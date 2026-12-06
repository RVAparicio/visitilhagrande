// Cuerpo de las ENTRADAS (pasada 14, maqueta V2 elegida por Sebastián):
// lógica pura para PostBody.astro, sin Astro (se prueba sola).
//  - topLevelBlocks: los bloques hijos directos del cuerpo renderizado.
//  - classify: «ancho» (foto, tabla, «Qué evitar»: van a todo el ancho y
//    llevan clear: right) o «texto» (párrafos, listas, títulos, recuadros).
//  - planCards: dónde va cada card de «Seguir leyendo» (float a la derecha
//    del texto, ≥1200) y a qué entrada apunta. Regla dura: una card solo va
//    al principio de un TRAMO de texto (entre dos piezas anchas) cuyo alto
//    ESTIMADO supera con margen el de la card, para no abrir nunca un blanco
//    ni empujar la pieza ancha que sigue. El alto real lo verifica el guard
//    de Playwright (auditvig/cards-v14.mjs); si una card empuja, se sube el
//    umbral (MIN_TRAMO) en vez de aceptar el blanco.

export interface Block {
  start: number;
  end: number;
  tag: string;
  html: string;
  kind: 'wide' | 'text';
}

const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr']);
const RAW = new Set(['script', 'style', 'textarea']);

/** Bloques de nivel superior (hijos directos) del HTML del cuerpo. */
export function topLevelBlocks(src: string): Block[] {
  const re = /<!--[\s\S]*?-->|<(\/?)([a-zA-Z][a-zA-Z0-9-]*)\b(?:[^>"']|"[^"]*"|'[^']*')*?(\/?)>/g;
  const out: Block[] = [];
  let depth = 0;
  let start = -1;
  let tag = '';
  for (let m; (m = re.exec(src)); ) {
    if (m[0].startsWith('<!--')) continue;
    const [, close, rawName, selfClose] = m;
    const name = rawName.toLowerCase();
    if (!close && RAW.has(name)) {
      const endRe = new RegExp(`</${name}\\s*>`, 'ig');
      endRe.lastIndex = re.lastIndex;
      const end = endRe.exec(src);
      const stop = end ? end.index + end[0].length : src.length;
      if (depth === 0) out.push(mk(src, m.index, stop, name));
      re.lastIndex = stop;
      continue;
    }
    if (VOID.has(name) || selfClose) {
      if (depth === 0 && !close) out.push(mk(src, m.index, re.lastIndex, name));
      continue;
    }
    if (close) {
      depth--;
      if (depth === 0 && start >= 0) {
        out.push(mk(src, start, re.lastIndex, tag));
        start = -1;
      }
    } else {
      if (depth === 0) { start = m.index; tag = name; }
      depth++;
    }
  }
  return out;
}

function mk(src: string, start: number, end: number, tag: string): Block {
  const html = src.slice(start, end);
  return { start, end, tag, html, kind: classify(tag, html) };
}

/** Pieza ancha: foto del cuerpo, tabla, «Qué evitar» o cualquier bloque con
 *  imagen, tabla, iframe o svg. Lo demás es texto (a la medida de lectura). */
export function classify(tag: string, html: string): 'wide' | 'text' {
  if (/^<div[^>]*class="[^"]*\b(table-wrap|avoid)\b/.test(html)) return 'wide';
  if (/<(img|picture|table|iframe|svg|video)\b/i.test(html)) return 'wide';
  return 'text';
}

const plain = (html: string) => html.replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/gi, ' ').replace(/\s+/g, ' ').trim();

/** Alto ESTIMADO (px) de un bloque de texto a la medida de 740 y letra de 18:
 *  a propósito por lo bajo (más caracteres por línea y líneas más bajas que
 *  las reales), así la estimación nunca promete más alto del que hay. */
export function estimateHeight(b: Block): number {
  const chars = plain(b.html).length;
  const lines = (cpl: number) => Math.max(1, Math.ceil(chars / cpl));
  switch (b.tag) {
    case 'h2': return 70;
    case 'h3': return 50;
    case 'ul':
    case 'ol': {
      const items = (b.html.match(/<li\b/g) ?? []).length || 1;
      return items * 8 + lines(92) * 28 + 18;
    }
    case 'blockquote': return lines(84) * 27 + 40 + 32;
    case 'p': return lines(95) * 29 + 18;
    default: return lines(95) * 28;
  }
}

/** Alto ESTIMADO de una pieza ancha (solo para espaciar las cards). */
export function estimateWide(b: Block): number {
  if (/table-wrap/.test(b.html.slice(0, 80))) return 60 + (b.html.match(/<tr\b/g) ?? []).length * 70;
  if (/\bavoid\b/.test(b.html.slice(0, 80))) return 600 + plain(b.html).length / 95 * 29;
  return 640;
}

export interface Tramo {
  first: number;       // índice del primer bloque de texto del tramo
  height: number;      // alto estimado del tramo
  y: number;           // posición estimada (px) del principio del tramo en el cuerpo
  hrefs: string[];     // enlaces internos del tramo, en orden
}

/** Tramos de texto corrido entre piezas anchas. */
export function tramos(blocks: Block[]): Tramo[] {
  const out: Tramo[] = [];
  let y = 0;
  let cur: Tramo | null = null;
  blocks.forEach((b, i) => {
    if (b.kind === 'wide') {
      cur = null;
      y += estimateWide(b);
      return;
    }
    const h = estimateHeight(b);
    if (!cur) { cur = { first: i, height: 0, y, hrefs: [] }; out.push(cur); }
    cur.height += h;
    for (const m of b.html.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)) if (m[1].startsWith('/')) cur.hrefs.push(m[1]);
    y += h;
  });
  return out;
}

/** Card de «Seguir leyendo»: alto real ~330 px (rótulo + foto 3:2 de 320 + pie). */
export const CARD_H = 330;
/** Tramo mínimo (estimado) para una card: card + 48 de aire + margen de error. */
export const MIN_TRAMO = CARD_H + 48 + 160;
/** Separación mínima entre cards y máximo por entrada. */
export const CARD_GAP = 900;
export const MAX_CARDS = 4;

/** Plan de cards: para cada tramo elegible, el destino (key) y el porqué. */
export function planCards<K>(
  ts: Tramo[],
  byHref: (href: string) => K | undefined,
  fallback: K[],
  keyOf: (k: K) => string,
  opts: { minTramo?: number; gap?: number; max?: number } = {}
): { block: number; target: K; reason: 'enlace' | 'tipo' }[] {
  const minTramo = opts.minTramo ?? MIN_TRAMO;
  const gap = opts.gap ?? CARD_GAP;
  const max = opts.max ?? MAX_CARDS;
  const used = new Set<string>();
  const out: { block: number; target: K; reason: 'enlace' | 'tipo' }[] = [];
  let lastY = -Infinity;
  for (const t of ts) {
    if (out.length >= max) break;
    if (t.height < minTramo || t.y - lastY < gap) continue;
    let target: K | undefined;
    let reason: 'enlace' | 'tipo' = 'enlace';
    for (const h of t.hrefs) {
      const k = byHref(h);
      if (k && !used.has(keyOf(k))) { target = k; break; }
    }
    if (!target) {
      reason = 'tipo';
      target = fallback.find((k) => !used.has(keyOf(k)));
    }
    if (!target) continue;
    used.add(keyOf(target));
    out.push({ block: t.first, target, reason });
    lastY = t.y;
  }
  return out;
}
