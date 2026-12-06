// Lógica PURA de las fotos de sección (sin Astro, para poder probarla sola):
//  - topLevelHeadingEnds: dónde termina cada H2 y cada H3 de nivel superior
//    del cuerpo renderizado;
//  - checkRecord: lo que se valida de cada registro de src/data/secciones
//    ANTES de filtrar por idioma (vale para todas las guías y la apertura);
//  - planCuts: para un idioma, qué fotos van y después de qué título, con la
//    validación de anclas (que existan y no se repitan en ese idioma).
// La usan section-photos.ts (checkRecord, al cargar los datos) y
// SectionBody.astro (planCuts). Pruebas: C:\Seba\auditvig\guards-v10.mjs.
import type { Lang } from '../i18n/config';

/** Lo mínimo de una foto de sección que necesita esta lógica. */
export interface AnchorPhoto {
  h2?: number;
  h3?: number;
  opener?: boolean;
  only?: readonly string[];
  ai?: boolean;
  credit?: unknown;
  source?: string;
  post?: string;
  src?: { src?: string };
  alt?: Partial<Record<string, string>>;
  caption?: Partial<Record<string, string>>;
}

/** Título al que pertenece una foto de sección (o undefined si es inválido). */
export function anchorOf(p: AnchorPhoto): { tag: 'h2' | 'h3'; n: number } | undefined {
  const ok = (n?: number) => Number.isInteger(n) && (n as number) >= 1;
  if (ok(p.h2) && p.h3 === undefined) return { tag: 'h2', n: p.h2 as number };
  if (ok(p.h3) && (p.h2 === undefined || p.h2 === 0)) return { tag: 'h3', n: p.h3 as number };
  return undefined;
}

/** Nombre del archivo de una imagen sin extensión ni hash de compilación
 *  («/_astro/cuaderno-lapiz-sombrero-ia.Bx8f_k2.jpg» → «cuaderno-lapiz-sombrero-ia»). */
export function baseNameOf(p: AnchorPhoto): string {
  const file = (p.src?.src ?? '').split('?')[0].split('/').pop() ?? '';
  return file.split('.')[0];
}

/** true si el archivo es una imagen generada con IA por su nombre (termina en -ia). */
export const isAiFile = (p: AnchorPhoto) => /-ia$/.test(baseNameOf(p));

/** Errores de un registro, sin mirar el HTML. Vacío = correcto. */
export function checkRecord(p: AnchorPhoto, langs: readonly string[]): string[] {
  const e: string[] = [];
  const name = baseNameOf(p) || '(sin archivo)';
  if (p.only !== undefined) {
    if (!Array.isArray(p.only) || p.only.length === 0) e.push(`«${name}»: only tiene que ser una lista no vacía de idiomas`);
    else for (const l of p.only) if (!langs.includes(l)) e.push(`«${name}»: only tiene un idioma que no existe: «${l}» (válidos: ${langs.join(', ')})`);
    if (p.opener) e.push(`«${name}»: una foto de apertura no puede llevar only (la apertura se muestra en los 4 idiomas)`);
  }
  if (isAiFile(p) && p.ai !== true) e.push(`«${name}»: el archivo termina en -ia (imagen generada con IA) y le falta ai: true`);
  if (p.ai === true && !isAiFile(p)) e.push(`«${name}»: tiene ai: true pero el archivo no termina en -ia`);
  if (p.ai && (p.credit || p.source)) e.push(`«${name}»: una imagen generada con IA no lleva credit ni source`);
  if (p.ai && p.caption !== undefined) e.push(`«${name}»: una imagen generada con IA no lleva caption (va sin pie visible)`);
  if (p.ai && p.post) e.push(`«${name}»: una imagen generada con IA no enlaza a una entrada (post)`);
  if (p.ai && p.opener) e.push(`«${name}»: una imagen generada con IA no puede ser la apertura`);
  if (!p.opener && !anchorOf(p)) e.push(`«${name}»: no dice a qué título pertenece (h2: n o h3: n, uno solo, desde 1): h2=${p.h2} h3=${p.h3}`);
  const pub = (p.only && p.only.length ? p.only : langs);
  for (const l of pub) {
    if (!p.alt?.[l]) e.push(`«${name}»: falta el alt en ${l}`);
    if (!p.ai && !p.caption?.[l]) e.push(`«${name}»: falta el pie en ${l}`);
  }
  return e;
}

/** Final (offset) de cada H2 y de cada H3 de nivel superior, en orden.
 *  Lector mínimo de etiquetas: lleva la profundidad, ignora comentarios y
 *  elementos vacíos, y consume script/style/textarea ENTEROS (apertura,
 *  contenido y cierre exacto) sin tocar la profundidad de afuera. */
export function topLevelHeadingEnds(src: string): { h2: number[]; h3: number[] } {
  const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr']);
  const RAW = new Set(['script', 'style', 'textarea']);
  const re = /<!--[\s\S]*?-->|<(\/?)([a-zA-Z][a-zA-Z0-9-]*)\b(?:[^>"']|"[^"]*"|'[^']*')*?(\/?)>/g;
  const ends = { h2: [] as number[], h3: [] as number[] };
  let depth = 0;
  let open: 'h2' | 'h3' | undefined;
  for (let m; (m = re.exec(src)); ) {
    if (m[0].startsWith('<!--')) continue;
    const [, close, rawName, selfClose] = m;
    const name = rawName.toLowerCase();
    if (RAW.has(name)) {
      if (close) throw new Error(`[fotos de sección] cierre </${name}> sin apertura en el cuerpo`);
      if (selfClose) continue;
      // saltar contenido + cierre exacto como una unidad
      const endRe = new RegExp(`</${name}\\s*>`, 'ig');
      endRe.lastIndex = re.lastIndex;
      const end = endRe.exec(src);
      if (!end) throw new Error(`[fotos de sección] <${name}> sin cierre en el cuerpo`);
      re.lastIndex = end.index + end[0].length;
      continue;
    }
    if (VOID.has(name) || selfClose) continue;
    if (close) {
      depth--;
      if (open && depth === 0 && name === open) {
        ends[open].push(re.lastIndex);
        open = undefined;
      }
    } else {
      if (depth === 0 && (name === 'h2' || name === 'h3')) open = name;
      depth++;
    }
  }
  return ends;
}

/** Para un idioma: fotos que se publican ahí (only), validadas contra el
 *  cuerpo (ancla existente, una por título) y ordenadas por posición. */
export function planCuts<P extends AnchorPhoto>(html: string, all: P[], lang: Lang | string, fail: (msg: string) => never): { at: number; fig: P }[] {
  const photos = all.filter((p) => !p.only || p.only.includes(lang));
  if (!photos.length) return [];
  const ends = topLevelHeadingEnds(html);
  const seen = new Set<string>();
  const cuts: { at: number; fig: P }[] = [];
  for (const p of photos) {
    const a = anchorOf(p);
    if (!a) fail(`«${baseNameOf(p)}» no dice a qué título pertenece (h2: n o h3: n, uno solo, desde 1): h2=${p.h2} h3=${p.h3}`);
    const { tag, n } = a!;
    const T = tag.toUpperCase();
    if (p.ai && (p.credit || p.source || p.caption)) fail(`la imagen generada con IA del ${T} ${n} no puede llevar caption, credit ni source (va sin pie)`);
    if (seen.has(`${tag} ${n}`)) fail(`dos fotos para el ${T} ${n} (una por título)`);
    seen.add(`${tag} ${n}`);
    const at = ends[tag][n - 1];
    if (at === undefined) fail(`la foto del ${T} ${n} apunta a un ${T} que no existe (el cuerpo tiene ${ends[tag].length})`);
    cuts.push({ at, fig: p });
  }
  return cuts.sort((a, b) => a.at - b.at);
}
