// Utilidades para trabajar con las colecciones de contenido (guías y entradas).
import { getCollection, type CollectionEntry } from 'astro:content';
import { localizedPath, type Lang } from '../i18n/config';
import { routes } from '../i18n/routes';
import { t, type UIKey } from '../i18n/ui';

export type Guide = CollectionEntry<'guides'>;
export type Post = CollectionEntry<'posts'>;
export type Hub = 'beaches' | 'trails';

// Lo mínimo que necesita getAlternates: sirve para guías y para entradas.
type Linkable = { data: { lang: Lang; slug: string; translationKey: string } };

/**
 * Dada la lista de entradas de UNA colección y un translationKey, devuelve las
 * versiones equivalentes en los otros idiomas, en el formato que esperan
 * Hreflang y LangSwitcher: { lang, path } (path = slug localizado).
 */
export function getAlternates(
  entries: Linkable[],
  translationKey: string
): { lang: Lang; path: string }[] {
  return entries
    .filter((e) => e.data.translationKey === translationKey)
    .map((e) => ({ lang: e.data.lang, path: e.data.slug }));
}

/** URL pública de una guía o entrada (con barra final). */
export const entryPath = (e: Linkable) => localizedPath(e.data.lang, e.data.slug);

/** Entradas publicadas (sin borradores). */
export const getPosts = () => getCollection('posts', ({ data }) => !data.draft);
export const getGuides = () => getCollection('guides', ({ data }) => !data.draft);

/** Entrada de un translationKey en un idioma (o undefined si todavía no existe). */
export const findPost = (posts: Post[], key: string, lang: Lang) =>
  posts.find((p) => p.data.translationKey === key && p.data.lang === lang);

/** URL de la entrada «Paseos en barco» (capítulo 03) en un idioma: la usan
 *  la portada, el menú y el footer. */
export const boatToursPath = async (lang: Lang) => {
  const p = findPost(await getPosts(), 'boat-tours', lang);
  return p ? entryPath(p) : undefined;
};

/** Nombre corto del lugar: `place` o el título hasta la primera coma / dos puntos. */
export const placeName = (p: Post) =>
  p.data.place ?? p.data.title.split(/\s*[:,—–]\s/)[0].replace(/[,:]$/, '').trim();

/** Etiqueta del tipo de entrada (Playa / Sendero / Paseo en barco). */
export const kindLabel = (p: Post) => t(p.data.lang, `kind_${p.data.kind}` as UIKey);

/** URL y nombre del hub principal de una entrada. */
export function hubLink(hub: Hub, lang: Lang) {
  return {
    href: localizedPath(lang, routes[hub][lang]),
    label: t(lang, hub === 'beaches' ? 'nav_beaches' : 'nav_trails'),
  };
}

/** Fecha legible en el idioma de la página. */
export const formatDate = (d: Date, lang: Lang) =>
  d.toLocaleDateString({ en: 'en-GB', fr: 'fr-FR', pt: 'pt-BR', es: 'es-AR' }[lang], {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });

/** Orden editorial de las entradas (home, ItemList de los hubs). */
export const POST_ORDER = [
  'lopes-mendes', 'dois-rios', 'pico-do-papagaio', 'boat-tours', 'lagoons',
  'feiticeira', 'angra-islands', 'remote-beaches', 'historic-circuit', 'walkable-beaches',
];
export const byPostOrder = (a: Post, b: Post) => {
  const i = (p: Post) => (POST_ORDER.indexOf(p.data.translationKey) + 1 || 99);
  return i(a) - i(b);
};
