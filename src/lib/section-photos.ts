// Fotos de las guías pilar con datos editoriales propios (no de una entrada):
//  - fotos POR SECCIÓN: cada una acompaña a un título concreto del cuerpo, un
//    H2 (h2: n) o un H3 (h3: n), contados por separado entre los de nivel
//    superior (≥1200 en la columna de margen, a la altura de su título; por
//    debajo, en línea después del título). Las inserta SectionBody.astro sin
//    tocar el contenido.
//  - foto de APERTURA (opener: true): reemplaza a la de GUIDE_OPENER
//    (src/lib/postales.ts) cuando la guía tiene una foto propia mejor.
// Datos: un archivo por guía en src/data/secciones/<translationKey>.ts con
//   export default [...] satisfies SectionPhoto[]
// y las fotos en src/assets/secciones/<translationKey>/.
// Atribución: datos estructurados (autor o línea de atribución exigida por la
// ficha, ficha de origen, licencia con versión exacta). Se publica junto a la
// foto con enlaces a la ficha y al texto legal de la licencia, y con la nota
// «recortada» (todas se recortan al formato de su caja).
// Imágenes generadas con IA (ai: true): sin pie visible (ni texto ni crédito),
// solo el alt (pasada 11). El build falla si una así trae caption, credit,
// source o post, o si es la apertura (section-anchors.ts → checkRecord).
// Archivos: JPG en src/assets/secciones/<guía>/…-ia.jpg (auditvig/convertir-ia.mjs).
import type { ImageMetadata } from 'astro';
import { locales, type Lang } from '../i18n/config';
import { anchorOf, checkRecord } from './section-anchors';
export { anchorOf };

/** Licencias usadas, con la URL de su texto legal (versión exacta). */
export const LICENSES = {
  'CC BY 2.0': 'https://creativecommons.org/licenses/by/2.0/',
  'CC BY-SA 2.0': 'https://creativecommons.org/licenses/by-sa/2.0/',
  'CC BY-SA 3.0': 'https://creativecommons.org/licenses/by-sa/3.0/',
  'CC BY-SA 4.0': 'https://creativecommons.org/licenses/by-sa/4.0/',
  'CC0 1.0': 'https://creativecommons.org/publicdomain/zero/1.0/',
} as const;
export type License = keyof typeof LICENSES;

export interface Credit {
  author?: string;      // nombre del autor tal como figura en la ficha
  attribution?: string; // línea de atribución EXIGIDA por la ficha (reemplaza a «Foto: autor»), p. ej. Mike Peel
  authorUrl?: string;   // solo si la ficha pide enlazar al autor
  license: License;
  modified?: boolean;   // recortada/editada respecto del original (por defecto sí: PlacePhoto recorta todas)
}

/** Recuadros del cuerpo como notas al margen (≥1200), por guía: 'caja' o 'filete'. */
export type MarginNotes = 'caja' | 'filete';

/** Formato de una foto en un tramo (relación de aspecto de la caja y del recurso). */
export type Format = '4:5' | '3:2' | '16:9';

export interface SectionPhoto {
  h2?: number;                   // n.º de H2 del cuerpo de la guía, empezando en 1 (mismo orden en los 4 idiomas); 0 en la apertura
  h3?: number;                   // o n.º de H3 de nivel superior del cuerpo, empezando en 1 (mismo orden en los 4 idiomas). Uno de los dos, no ambos
  opener?: boolean;              // true: es la foto de APERTURA de la guía (h2 se ignora)
  src: ImageMetadata;            // import del .jpg
  alt: Record<Lang, string>;
  caption?: Record<Lang, string>; // pie corto y factual (obligatorio en fotos reales; prohibido en las ai)
  credit?: Credit;               // obligatorio para fotos de terceros con licencia CC
  only?: Lang[];                 // solo en estos idiomas (guías cuyo cuerpo cambia según el idioma, p. ej. «arrival»: es «Desde Argentina», en/fr/pt «Desde Río»); el ordinal se valida solo ahí
  ai?: boolean;                  // imagen ILUSTRATIVA generada con IA (archivo «-ia»): SIN pie visible (pasada 11), solo alt; nunca lleva caption, credit, source ni post, y no puede ser apertura
  source?: string;               // URL de la ficha de origen: se enlaza en el crédito
  post?: string;                 // translationKey de una entrada del blog: si está, el pie enlaza a esa entrada
  format?: Format;               // formato en el margen ≥1200 (por defecto 3:2)
  position?: string;             // encuadre del recorte en el margen (gravedad de sharp: 'centre', 'left', 'right top'…)
  inline?: { format?: '4:5' | '16:9'; position?: string }; // <1200: por defecto 16:9 hasta 640 de ancho; '4:5' = vertical compacta
}

// Cargador: todos los archivos de datos que existan (si una guía no tiene, su
// lista queda vacía y la guía se ve bien igual).
const FILES = import.meta.glob<{ default: SectionPhoto[]; marginNotes?: MarginNotes }>('../data/secciones/*.ts', { eager: true });

// Validación de TODOS los registros, de todas las guías, antes de filtrar por
// idioma (section-anchors.ts → checkRecord): only (lista no vacía de idiomas
// existentes; prohibido en la apertura), procedencia IA (archivo «-ia» ⇔
// ai: true; sin caption, credit, source ni post; no apertura), ancla bien
// formada, alt en cada idioma donde se publica y pie en las fotos reales. Si algo falla, el build se corta con la lista.
{
  const errors = Object.entries(FILES).flatMap(([file, mod]) =>
    (mod.default ?? []).flatMap((p) => checkRecord(p, locales).map((m) => `${file.split('/').pop()}: ${m}`))
  );
  if (errors.length) throw new Error(`[fotos de sección] datos inválidos:\n  ${errors.join('\n  ')}`);
}

// El archivo de la guía cuyo translationKey real es «arrival» (es: «Desde
// Argentina»; en/fr/pt: «Desde Río») se llama from-argentina.ts.
const ALIAS: Record<string, string[]> = { arrival: ['arrival', 'from-argentina'] };

function load(translationKey: string): SectionPhoto[] {
  for (const n of ALIAS[translationKey] ?? [translationKey]) {
    const mod = Object.entries(FILES).find(([k]) => k.endsWith(`/${n}.ts`))?.[1];
    if (mod?.default?.length) return mod.default.filter((p) => p && p.src);
  }
  return [];
}

/** Fotos de sección de una guía (sin la de apertura). Las valida y las ordena
 *  SectionBody.astro, que sabe dónde cae cada H2 y cada H3 en el cuerpo. */
export function sectionPhotosFor(translationKey: string): SectionPhoto[] {
  return load(translationKey).filter((p) => !p.opener);
}

/** Notas al margen de una guía (export const marginNotes en su archivo de datos), o undefined. */
export function marginNotesFor(translationKey: string): MarginNotes | undefined {
  for (const n of ALIAS[translationKey] ?? [translationKey]) {
    const mod = Object.entries(FILES).find(([k]) => k.endsWith(`/${n}.ts`))?.[1];
    if (mod) return mod.marginNotes === 'caja' || mod.marginNotes === 'filete' ? mod.marginNotes : undefined;
  }
  return undefined;
}

/** Foto de apertura propia de una guía, si la tiene. */
export const openerPhotoFor = (translationKey: string) => load(translationKey).find((p) => p.opener);

/** Nombre corto de la fuente a partir de su URL. */
export const sourceName = (url: string) =>
  /commons\.wikimedia\.org/.test(url) ? 'Wikimedia Commons' : /flickr\.com/.test(url) ? 'Flickr' : new URL(url).hostname.replace(/^www\./, '');
