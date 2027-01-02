// «Postales»: fotos de lugares de la isla (las entradas del blog). Las usan
// las guías pilar (foto de apertura de GUIDE_OPENER y la colección final
// «Lugares de la isla») y las entradas (relacionadas en el margen).
// Todo se decide al compilar: qué entradas, en qué orden y cuántas.
// La foto, su alt, el tipo y el nombre salen de los datos de cada entrada en
// el idioma de la página (lo mismo que usa PostCard): nada inventado.
import type { ImageMetadata } from 'astro';
import type { Lang } from '../i18n/config';
import { findPost, POST_ORDER, type Post } from './content';

// Foto de APERTURA de las guías pilar que NO tienen una foto de apertura
// propia en sus datos (src/data/secciones: opener: true; hoy «Cómo llegar»,
// «Dónde dormir» y «Cómo pagar» usan una foto de Vila do Abraão de Commons).
// Aquí, una foto de una entrada del blog (puede ser una de su cuerpo: el alt
// sale del Markdown de esa entrada en el idioma de la página) y el pie
// identifica y enlaza esa entrada.
export const GUIDE_OPENER: Record<string, { post: string; file: string }> = {
  // el amanecer despejado desde el Pico: el tiempo que se busca
  'best-time': { post: 'pico-do-papagaio', file: 'pico-do-papagaio-summit-sunrise-ilha-grande.jpg' },
  // Aventureiro, parada de la Volta à Ilha: la isla entera, del otro lado de
  // Abraão (antes Lopes Mendes aérea, que repetía la foto del H2 3)
  itineraries: { post: 'remote-beaches', file: 'praia-do-aventureiro-leaning-palm-ilha-grande.jpg' },
  // «Qué hacer»: Lopes Mendes desde el aire, lo primero que recomienda la guía
  'things-to-do': { post: 'lopes-mendes', file: 'lopes-mendes-aerial-ilha-grande.jpg' },
  // el bar flotante de Lagoa Azul: comer y beber en el paseo
  food: { post: 'lagoons', file: 'lagoa-azul-floating-bar-ilha-grande.jpg' },
  // «Desde Argentina» (es) / «Desde Río» (en, fr, pt): llegar a la isla; Lopes Mendes, la playa que más se busca
  arrival: { post: 'lopes-mendes', file: 'lopes-mendes-beach-ilha-grande.jpg' },
  // neutra y representativa: el agua de Lagoa Verde
  faq: { post: 'lagoons', file: 'lagoa-verde-aerial-ilha-grande.jpg' },
};

// Lugares de cada guía («Lugares de la isla»), por afinidad. Se excluyen los
// que ya se ven en la apertura o en una foto de sección (PLACE_OF_PHOTO). Lo
// que falte se completa con POST_ORDER (orden estable).
export const GUIDE_PLACES: Record<string, string[]> = {
  'getting-there': ['boat-tours', 'lagoons', 'remote-beaches', 'lopes-mendes', 'dois-rios'],
  'where-to-stay': ['feiticeira', 'lopes-mendes', 'dois-rios', 'pico-do-papagaio', 'lagoons'],
  'best-time': ['lopes-mendes', 'lagoons', 'remote-beaches', 'boat-tours', 'dois-rios'],
  itineraries: ['lagoons', 'pico-do-papagaio', 'dois-rios', 'boat-tours', 'feiticeira', 'angra-islands', 'remote-beaches', 'historic-circuit'],
  'things-to-do': ['lagoons', 'boat-tours', 'feiticeira', 'pico-do-papagaio', 'dois-rios', 'angra-islands', 'remote-beaches'],
  food: ['boat-tours', 'lopes-mendes', 'feiticeira'],
  money: ['boat-tours', 'dois-rios', 'lopes-mendes', 'angra-islands'],
  arrival: ['boat-tours', 'lagoons', 'pico-do-papagaio', 'dois-rios'],
  faq: ['remote-beaches', 'lopes-mendes', 'boat-tours', 'historic-circuit', 'feiticeira'],
  // tortugas en las lagunas, delfines en los paseos, coatíes y puma del lado de Dois Rios
  wildlife: ['lagoons', 'boat-tours', 'dois-rios', 'remote-beaches', 'lopes-mendes'],
};

// Encuadre de cada foto (por archivo): pos = gravedad del recorte real (sharp:
// 'left', 'right', 'top', 'centre'…); wide = solo 3:2 (el motivo no entra con
// aire en 4:5, o el original no da 640 px de ancho en 4:5).
export type Frame = { pos: string; wide?: boolean };
export const FRAME: Record<string, Frame> = {
  'lopes-mendes-aerial-ilha-grande.jpg': { pos: 'left' },                 // la curva de arena a la izquierda
  'pico-do-papagaio-summit-sunrise-ilha-grande.jpg': { pos: 'right', wide: true }, // los tres al borde de la roca
  'cachoeira-da-feiticeira-ilha-grande.jpg': { pos: 'centre' },
  'aqueduto-ruins-ilha-grande.jpg': { pos: 'top' },                      // los arcos arriba
  'praia-do-aventureiro-leaning-palm-ilha-grande.jpg': { pos: 'centre' },
  'caxadaco-cove-aerial-ilha-grande.jpg': { pos: 'centre', wide: true }, // panorámica 1600×588
  'cataguas-islet-aerial-ilha-grande.jpg': { pos: 'centre' },
  'lagoa-verde-aerial-ilha-grande.jpg': { pos: 'left' },                 // la costa y las piedras a la izquierda
  'dois-rios-aerial-bay-ilha-grande.jpg': { pos: 'centre', wide: true }, // 800×600: 4:5 no llega a 640
  'lagoa-azul-floating-bar-ilha-grande.jpg': { pos: 'right' },           // el bar flotante a la derecha
  'lopes-mendes-beach-ilha-grande.jpg': { pos: 'centre' },
};
const fileOf = (img: ImageMetadata) => img.src.split('/').pop()!.split('?')[0].replace(/\.[0-9a-zA-Z_-]+\.(jpe?g|png|webp)$/, '.$1');
export const frameOf = (img: ImageMetadata): Frame => {
  const name = fileOf(img);
  return FRAME[name] ?? Object.entries(FRAME).find(([k]) => name.startsWith(k.replace(/\.[a-z]+$/, '')))?.[1] ?? { pos: 'centre' };
};

// Todas las fotos de src/assets, por nombre de archivo (para las aperturas que
// usan una foto del cuerpo de la entrada).
const ASSETS = import.meta.glob<ImageMetadata>('../assets/*.{jpg,jpeg,png}', { eager: true, import: 'default' });
const assetByFile = (file: string) => Object.entries(ASSETS).find(([k]) => k.endsWith('/' + file))?.[1];

export type Photo = { src: ImageMetadata; alt: string; frame: Frame };

/** Foto de apertura de una guía en un idioma: la elegida en GUIDE_OPENER, con
 *  el alt que esa foto tiene en la entrada (hero o Markdown del cuerpo). Si la
 *  foto no aparece en esa entrada en ese idioma, se usa la foto principal. */
export function openerFor(guideKey: string, posts: Post[], lang: Lang): { post: Post; photo: Photo } | undefined {
  const o = GUIDE_OPENER[guideKey];
  const post = o && findPost(posts, o.post, lang);
  if (!post) return undefined;
  const esc = o.file.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const inBody = (post.body ?? '').match(new RegExp('!\\[([^\\]]*)\\]\\([^)]*' + esc + '\\)'));
  const src = assetByFile(o.file);
  if (inBody && src) return { post, photo: { src, alt: inBody[1], frame: FRAME[o.file] ?? { pos: 'centre' } } };
  if (post.data.hero && fileOf(post.data.hero).startsWith(o.file.replace(/\.[a-z]+$/, ''))) {
    return { post, photo: { src: post.data.hero, alt: post.data.heroAlt ?? '', frame: FRAME[o.file] ?? { pos: 'centre' } } };
  }
  return post.data.hero ? { post, photo: { src: post.data.hero, alt: post.data.heroAlt ?? '', frame: frameOf(post.data.hero) } } : undefined;
}

/** Palabras del cuerpo (Markdown/MDX sin código, etiquetas ni URLs). */
export function bodyWords(body: string | undefined): number {
  const txt = (body ?? '')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\]\([^)]*\)/g, ']')
    .replace(/[#>*_|`~\-]+/g, ' ');
  return txt.split(/\s+/).filter((w) => /\p{L}/u.test(w)).length;
}

/** Cuántas postales según el largo (mínimo 2, máximo 8). Medido a 1440 en las
 *  8 guías × 4 idiomas: el cuerpo mide ~3,9 px por palabra (con tablas y
 *  listas), cada foto del cuerpo ~560 px y una postal ~430 px. Se busca un
 *  hueco de ~1000 px entre postales (a 1440×900 casi siempre hay una foto a
 *  la vista o a menos de media pantalla): n = (alto + hueco) / (postal +
 *  hueco). ≈ 1 cada 370 palabras. */
export const postalCount = (words: number, photos = 0) =>
  Math.max(2, Math.min(8, Math.round((words * 3.9 + photos * 560 + 1000) / (430 + 1000))));

/** Fotos del cuerpo (Markdown ![…](…) o <img>): cada una suma ~560 px a 1440. */
export const bodyPhotos = (body: string | undefined) =>
  ((body ?? '').match(/!\[[^\]]*\]\([^)]+\)|<img\b/g) ?? []).length;

/** Postales de una entrada: primero sus relacionadas (como vienen), después
 *  el resto con foto en orden estable, sin repetir ni incluir la propia. */
export function postalesForPost(self: Post, related: Post[], posts: Post[], lang: Lang, n: number): Post[] {
  const seen = new Set([self.data.translationKey, ...related.map((p) => p.data.translationKey)]);
  const fill = POST_ORDER.filter((k) => !seen.has(k))
    .map((k) => findPost(posts, k, lang))
    .filter((p): p is Post => !!p?.data.hero);
  return [...related, ...fill].slice(0, Math.max(n, related.length));
}

// Fotos de sección que muestran un lugar con entrada propia (aunque su pie no
// enlace a ella): ese lugar no se repite en «Lugares de la isla».
export const PLACE_OF_PHOTO: Record<string, string> = {
  'praia-de-dois-rios-ilha-grande': 'dois-rios',
  'riacho-trilha-dois-rios-ilha-grande': 'dois-rios',
  'caxadaco-ilha-grande': 'remote-beaches',
  'praia-da-parnaioca-ilha-grande': 'remote-beaches',
  'cachoeira-da-feiticeira-ilha-grande': 'feiticeira',
  'pico-do-papagaio-vila-do-abraao-ilha-grande': 'pico-do-papagaio',
  'trilha-pico-do-papagaio-ilha-grande': 'pico-do-papagaio',
  'praia-do-abraaozinho-ilha-grande': 'walkable-beaches',
  'lopes-mendes-aerial-surf-ilha-grande': 'lopes-mendes',
};
/** Lugar (translationKey de entrada) que muestra una foto, si lo hay. */
export const placeOfPhoto = (img: ImageMetadata) => PLACE_OF_PHOTO[fileOf(img).replace(/.[a-z]+$/i, '')];

/** Entradas con foto, por afinidad y luego en orden estable, sin repetir y
 *  sin las entradas que la guía ya muestra (apertura y fotos de sección). */
export function placesFor(guideKey: string, posts: Post[], lang: Lang, shown: string[] = []): Post[] {
  const keys = [...(GUIDE_PLACES[guideKey] ?? []), ...POST_ORDER];
  const seen = new Set<string>([...(GUIDE_OPENER[guideKey] ? [GUIDE_OPENER[guideKey].post] : []), ...shown]);
  const out: Post[] = [];
  for (const k of keys) {
    if (seen.has(k)) continue;
    seen.add(k);
    const p = findPost(posts, k, lang);
    if (p?.data.hero) out.push(p);
  }
  return out;
}
