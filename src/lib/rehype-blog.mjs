// Plugin rehype del blog: retoca el HTML que sale del Markdown/MDX SIN tocar
// los archivos de contenido.
//  1. Envuelve cada <table> en un contenedor con scroll horizontal propio
//     (así una tabla ancha nunca hace desbordar la página en el móvil).
//  2. Marca como "aviso" (tinte cálido) los callouts que empiezan con ⚠️ o
//     cuyo título en negrita habla de "qué evitar".
//  3. Agrupa cada sección "Qué evitar / What to avoid / À éviter / O que evitar"
//     (el título y todo lo que sigue hasta el próximo título del mismo nivel)
//     en un bloque con el mismo tinte cálido. El id del título no cambia.
//  4. «Consejo de local»: los callouts (o párrafos sueltos del nivel raíz) cuyo
//     título en negrita empieza con «Tip de local», «Consejo», «Local tip»,
//     «Tip», «Astuce (de local)», «Conseil», «Dica (de local)» llevan la voz
//     del autor: se les suma una línea con su avatar (CSS, variable --avatar)
//     y su nombre. El texto del contenido no cambia.
//  5. Los callouts que ya arrancan con un emoji se marcan (.callout--emoji)
//     para no sumarles un segundo icono.

const AVOID_TITLE = /^(qu[ée] evitar|what to avoid|[àa] [ée]viter|o que evitar)$/i;
const AVOID_WORDS = /(evitar|avoid|[ée]viter)/i;
const WARN_START = /^\s*(⚠|🚫|⛔)/u;
const EMOJI_START = /^\s*\p{Extended_Pictographic}/u;
// «Tip de local — …», «Consejo: …», «Local tip — …», «Astuce de local — …», «Dica — …»
const LOCAL_TIP = /^(tip de local|consejo de local|consejo|local tip|tip|astuce de local|astuce|conseil de local|conseil|dica de local|dica)\b/i;
// Etiqueta de la voz local, con los mismos textos de la línea de autor (ui.ts: byline_lives).
const AUTHOR = 'Ricardo Aparicio';
const LIVES = { en: 'lives on the island', fr: 'vit sur l’île', pt: 'mora na ilha', es: 'vive en la isla' };
const langOf = (file) => {
  const p = String((file && (file.path || (file.history && file.history[0]))) || '');
  const m = p.match(/\.(en|fr|pt|es)\.mdx?$/);
  return m ? m[1] : null;
};
const whoLine = (lang) => ({
  type: 'element',
  tagName: 'p',
  properties: { className: ['callout__who'] },
  children: [
    { type: 'element', tagName: 'span', properties: { className: ['callout__avatar'], ariaHidden: 'true' }, children: [] },
    {
      type: 'element',
      tagName: 'span',
      properties: {},
      children: [
        { type: 'element', tagName: 'strong', properties: {}, children: [{ type: 'text', value: AUTHOR }] },
        ...(LIVES[lang] ? [{ type: 'text', value: ' · ' + LIVES[lang] }] : []),
      ],
    },
  ],
});

const isEl = (n, tag) => n && n.type === 'element' && (!tag || n.tagName === tag);
const headingLevel = (n) => (isEl(n) && /^h[1-6]$/.test(n.tagName) ? Number(n.tagName[1]) : 0);

function textOf(node) {
  if (!node) return '';
  if (node.type === 'text') return node.value;
  if (node.children) return node.children.map(textOf).join('');
  return '';
}

function addClass(node, cls) {
  const p = (node.properties ||= {});
  const cur = Array.isArray(p.className) ? p.className : p.className ? [p.className] : [];
  p.className = [...cur, cls];
}

function walk(node, fn, parent = null) {
  fn(node, parent);
  if (node.children) for (const c of [...node.children]) walk(c, fn, node);
}

// Primer elemento con contenido real del callout (salta textos en blanco).
function firstStrongText(bq) {
  const firstP = (bq.children || []).find((c) => isEl(c));
  if (!firstP) return '';
  const firstChild = (firstP.children || []).find((c) => !(c.type === 'text' && !c.value.trim()));
  return isEl(firstChild, 'strong') ? textOf(firstChild) : '';
}

// Texto del <strong> con que arranca un párrafo ('' si no arranca con uno).
function leadStrong(p) {
  const first = (p.children || []).find((c) => !(c.type === 'text' && !c.value.trim()));
  return isEl(first, 'strong') ? textOf(first).trim() : '';
}

function wrapAvoidSections(children) {
  const out = [];
  for (let i = 0; i < children.length; i++) {
    const n = children[i];
    const lvl = headingLevel(n);
    if (lvl >= 2 && AVOID_TITLE.test(textOf(n).trim())) {
      const group = [n];
      let j = i + 1;
      for (; j < children.length; j++) {
        const l = headingLevel(children[j]);
        if (l && l <= lvl) break;
        group.push(children[j]);
      }
      out.push({ type: 'element', tagName: 'div', properties: { className: ['avoid'] }, children: group });
      i = j - 1;
    } else out.push(n);
  }
  return out;
}

export default function rehypeBlog() {
  return (tree, file) => {
    const lang = langOf(file);
    // 1 + 2: tablas y callouts, a cualquier profundidad.
    walk(tree, (node, parent) => {
      if (isEl(node, 'table') && parent && !(isEl(parent, 'div') && (parent.properties?.className || []).includes('table-wrap'))) {
        const head = [];
        walk(node, (c) => { if (isEl(c, 'th')) head.push(textOf(c).trim()); });
        const label = head.filter(Boolean).join(' · ').slice(0, 120) || 'Table';
        const idx = parent.children.indexOf(node);
        parent.children[idx] = {
          type: 'element',
          tagName: 'div',
          properties: { className: ['table-wrap'], tabIndex: 0, role: 'region', ariaLabel: label },
          children: [node],
        };
      }
      if (isEl(node, 'blockquote')) {
        const txt = textOf(node);
        const title = firstStrongText(node).trim();
        if (EMOJI_START.test(txt)) addClass(node, 'callout--emoji');
        if (LOCAL_TIP.test(title)) {
          addClass(node, 'callout--local');
          node.children.unshift(whoLine(lang));
        } else if (WARN_START.test(txt) || AVOID_WORDS.test(title)) addClass(node, 'callout--warn');
      }
    });
    // 4b: párrafos sueltos de «consejo de local» (nivel raíz) → recuadro con la voz del autor.
    tree.children = tree.children.map((n) =>
      isEl(n, 'p') && LOCAL_TIP.test(leadStrong(n))
        ? { type: 'element', tagName: 'aside', properties: { className: ['callout--local'] }, children: [whoLine(lang), n] }
        : n
    );
    // 3: secciones "qué evitar" (solo al nivel raíz del documento).
    tree.children = wrapAvoidSections(tree.children);
  };
}
