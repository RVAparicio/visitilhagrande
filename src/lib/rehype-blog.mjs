// Plugin rehype del blog: retoca el HTML que sale del Markdown/MDX SIN tocar
// los archivos de contenido.
//  1. Envuelve cada <table> en un contenedor con scroll horizontal propio
//     (así una tabla ancha nunca hace desbordar la página en el móvil).
//     Pasada 12: cuenta las columnas (.table-wrap--cols-N, sumando colspan) y, desde 4,
//     marca .table-wrap--stack: por debajo de 640 cada fila se apila (CSS),
//     sin scroll de costado. Cada <td> lleva data-label con el texto del
//     <th> de su columna (el rótulo del par «RÓTULO · valor»), y la tabla los
//     role de tabla (table/rowgroup/row/columnheader/rowheader/cell) porque el
//     CSS apilado le saca display: table. Texto y orden del DOM no cambian.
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
//  6. Los callouts largos (más de LONG_CALLOUT caracteres o más de dos bloques)
//     llevan además .callout--long (filete + tinte mínimo en vez de caja).
//  7. Fotos del cuerpo de las ENTRADAS (colección posts, .md) responsivas: a
//     cada <img> local se le suman `widths` y `sizes`. Este plugin corre ANTES
//     del rehypeImages de Astro, que pasa todas las propiedades del nodo a
//     getImage() → sale un srcset real (nunca más ancho que el original) y el
//     `sizes` de la columna. alt, width/height (proporción) y enlaces no cambian.
//     Guías y hubs (.mdx) no se tocan: su maquetación es de otra plantilla.
//  ⚠ Si cambiás este archivo, borrá node_modules/.astro/data-store.json antes de
//    compilar: el loader de contenido guarda el HTML ya renderizado.

// Más de esto (caracteres de texto) = aviso largo → .callout--long.
const LONG_CALLOUT = 420;
const AVOID_TITLE =/^(qu[ée] evitar|what to avoid|[àa] [ée]viter|o que evitar)$/i;
const AVOID_WORDS = /(evitar|avoid|[ée]viter)/i;
const WARN_START = /^\s*(⚠|🚫|⛔)/u;
// ⛔ = advertencia fuerte (rojo), encima del tinte de aviso.
const DANGER_START = /^\s*⛔/u;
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

// 7: fotos del cuerpo. Columna: 832 desde 896 px de viewport (pieza ancha de la
// prosa, global.css «piezas anchas»), y el ancho del viewport menos el gutter
// (32 ≥768, 20 debajo) por debajo. 1664 = 832 a DPR 2.
const BODY_IMG_WIDTHS = [400, 640, 832, 1248, 1664];
const BODY_IMG_SIZES = '(min-width: 896px) 832px, (min-width: 768px) calc(100vw - 64px), calc(100vw - 40px)';
const isPostFile = (file) => {
  const p = String((file && (file.path || (file.history && file.history[0]))) || '').replace(/\\/g, '/');
  return /\/content\/posts\/[^/]+\.md$/.test(p);
};
const isLocalSrc = (src) => typeof src === 'string' && !/^(https?:)?\/\//.test(src) && !src.startsWith('data:');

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
    const responsiveImages = isPostFile(file);
    // 1 + 2: tablas y callouts, a cualquier profundidad.
    walk(tree, (node, parent) => {
      // 7: fotos del cuerpo responsivas (solo entradas)
      if (responsiveImages && isEl(node, 'img') && isLocalSrc(node.properties?.src) && !node.properties.widths) {
        node.properties.widths = BODY_IMG_WIDTHS;
        node.properties.sizes = BODY_IMG_SIZES;
      }
      if (isEl(node, 'table') && parent && !(isEl(parent, 'div') && (parent.properties?.className || []).includes('table-wrap'))) {
        const head = [];
        walk(node, (c) => { if (isEl(c, 'th')) head.push(textOf(c).trim()); });
        const label = head.filter(Boolean).join(' · ').slice(0, 120) || 'Table';
        // columnas, rótulos por columna (del primer <tr> con <th>) y roles
        const rows = [];
        walk(node, (c) => { if (isEl(c, 'tr')) rows.push(c); });
        const cellsOf = (r) => (r.children || []).filter((c) => isEl(c, 'th') || isEl(c, 'td'));
        // posición REAL de columna (sumando colspan); rowspan o un thead de más
        // de una fila: la tabla queda como tabla normal (sin apilar ni rótulos),
        // mejor que rotular mal
        const spanOf = (c, k) => Math.max(1, parseInt(String((c.properties || {})[k] ?? 1), 10) || 1);
        const posOf = (r) => { let p = 0; return cellsOf(r).map((c) => { const at = p; p += spanOf(c, 'colSpan'); return at; }); };
        const widthOf = (r) => cellsOf(r).reduce((n, c) => n + spanOf(c, 'colSpan'), 0);
        const cols = Math.max(0, ...rows.map(widthOf));
        let theadRows = 0;
        walk(node, (c) => { if (isEl(c, 'thead')) walk(c, (x) => { if (isEl(x, 'tr')) theadRows++; }); });
        const complex = theadRows > 1 || rows.some((r) => cellsOf(r).some((c) => spanOf(c, 'rowSpan') > 1));
        const headRow = complex ? undefined : rows.find((r) => cellsOf(r).some((c) => isEl(c, 'th')));
        const labels = [];
        if (headRow) {
          const ps = posOf(headRow);
          cellsOf(headRow).forEach((c, i) => { for (let k = 0; k < spanOf(c, 'colSpan'); k++) labels[ps[i] + k] = textOf(c).trim(); });
        }
        const stack = cols >= 4 && !complex;
        node.properties = { ...(node.properties || {}), role: 'table' };
        walk(node, (c) => { if (isEl(c, 'thead') || isEl(c, 'tbody')) c.properties = { ...(c.properties || {}), role: 'rowgroup' }; });
        for (const r of rows) {
          r.properties = { ...(r.properties || {}), role: 'row' };
          const ps = posOf(r);
          cellsOf(r).forEach((c, i) => {
            if (isEl(c, 'th')) c.properties = { ...(c.properties || {}), role: 'columnheader' };
            else {
              c.properties = { ...(c.properties || {}), role: ps[i] === 0 ? 'rowheader' : 'cell' };
              if (labels[ps[i]]) c.properties.dataLabel = labels[ps[i]];
            }
          });
        }
        const idx = parent.children.indexOf(node);
        parent.children[idx] = {
          type: 'element',
          tagName: 'div',
          properties: { className: ['table-wrap', `table-wrap--cols-${cols}`, ...(stack ? ['table-wrap--stack'] : [])], tabIndex: 0, role: 'region', ariaLabel: label },
          children: [node],
        };
      }
      if (isEl(node, 'blockquote')) {
        const txt = textOf(node);
        const title = firstStrongText(node).trim();
        if (EMOJI_START.test(txt)) addClass(node, 'callout--emoji');
        if (DANGER_START.test(txt)) addClass(node, 'callout--danger');
        // 6: aviso LARGO (texto extenso o más de dos bloques): se presenta con
        //    filete y tinte mínimo en vez de una caja de color (solo cambia la clase).
        const blocks = (node.children || []).filter((c) => isEl(c)).length;
        if (txt.replace(/\s+/g, ' ').trim().length > LONG_CALLOUT || blocks > 2) addClass(node, 'callout--long');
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
