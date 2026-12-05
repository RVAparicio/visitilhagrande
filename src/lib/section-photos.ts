// Fotos de las guías pilar con datos editoriales propios (no de una entrada):
//  - fotos POR SECCIÓN: cada una acompaña a un H2 concreto del cuerpo (≥1200
//    en la columna de margen, a la altura de su H2; por debajo, en línea
//    después del H2). Las inserta SectionBody.astro sin tocar el contenido.
//  - foto de APERTURA (opener: true): reemplaza a la de GUIDE_OPENER
//    (src/lib/postales.ts) cuando la guía tiene una foto propia mejor.
// Datos: un archivo por guía en src/data/secciones/<translationKey>.ts con
//   export default [...] satisfies SectionPhoto[]
// y las fotos en src/assets/secciones/<translationKey>/.
// Atribución: datos estructurados (autor o línea de atribución exigida por la
// ficha, ficha de origen, licencia con versión exacta). Se publica junto a la
// foto con enlaces a la ficha y al texto legal de la licencia, y con la nota
// «recortada» (todas se recortan al formato de su caja).
import type { ImageMetadata } from 'astro';
import type { Lang } from '../i18n/config';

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

/** Formato de una foto en un tramo (relación de aspecto de la caja y del recurso). */
export type Format = '4:5' | '3:2' | '16:9';

export interface SectionPhoto {
  h2: number;                    // n.º de H2 del cuerpo de la guía, empezando en 1 (mismo orden en los 4 idiomas); 0 en la apertura
  opener?: boolean;              // true: es la foto de APERTURA de la guía (h2 se ignora)
  src: ImageMetadata;            // import del .jpg
  alt: Record<Lang, string>;
  caption: Record<Lang, string>; // pie corto y factual
  credit?: Credit;               // obligatorio para fotos de terceros con licencia CC
  source?: string;               // URL de la ficha de origen: se enlaza en el crédito
  post?: string;                 // translationKey de una entrada del blog: si está, el pie enlaza a esa entrada
  format?: Format;               // formato en el margen ≥1200 (por defecto 3:2)
  position?: string;             // encuadre del recorte en el margen (gravedad de sharp: 'centre', 'left', 'right top'…)
  inline?: { format?: '4:5' | '16:9'; position?: string }; // <1200: por defecto 16:9 hasta 640 de ancho; '4:5' = vertical compacta
}

// Cargador: todos los archivos de datos que existan (si una guía no tiene, su
// lista queda vacía y la guía se ve bien igual).
const FILES = import.meta.glob<{ default: SectionPhoto[] }>('../data/secciones/*.ts', { eager: true });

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

/** Fotos de sección de una guía, ordenadas por H2 (sin la de apertura). */
export function sectionPhotosFor(translationKey: string): SectionPhoto[] {
  return load(translationKey)
    .filter((p) => !p.opener && Number.isInteger(p.h2) && p.h2 >= 1)
    .sort((a, b) => a.h2 - b.h2);
}

/** Foto de apertura propia de una guía, si la tiene. */
export const openerPhotoFor = (translationKey: string) => load(translationKey).find((p) => p.opener);

/** Nombre corto de la fuente a partir de su URL. */
export const sourceName = (url: string) =>
  /commons\.wikimedia\.org/.test(url) ? 'Wikimedia Commons' : /flickr\.com/.test(url) ? 'Flickr' : new URL(url).hostname.replace(/^www\./, '');
