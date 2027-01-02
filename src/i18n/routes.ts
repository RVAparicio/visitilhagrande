// Mapa central de slugs de cada pilar por idioma.
// Un solo lugar: lo usan el Header, el Footer, la home y la caja de autor.
// OJO: los slugs tienen que coincidir con el frontmatter de src/content/guides.
import type { Lang } from './config';
import type { UIKey } from './ui';

export const routes = {
  gettingThere: {
    en: 'how-to-get-to-ilha-grande',
    fr: 'comment-aller-a-ilha-grande',
    pt: 'como-chegar-na-ilha-grande',
    es: 'como-llegar-a-ilha-grande',
  },
  whereToStay: {
    en: 'where-to-stay-ilha-grande',
    fr: 'ou-dormir-ilha-grande',
    pt: 'onde-ficar-ilha-grande',
    es: 'donde-dormir-ilha-grande',
  },
  beaches: {
    en: 'ilha-grande-beaches',
    fr: 'plages-ilha-grande',
    pt: 'praias-ilha-grande',
    es: 'playas-ilha-grande',
  },
  trails: {
    en: 'ilha-grande-trails',
    fr: 'sentiers-ilha-grande',
    pt: 'trilhas-ilha-grande',
    es: 'senderos-ilha-grande',
  },
  bestTime: {
    en: 'best-time-to-visit-ilha-grande',
    fr: 'quand-visiter-ilha-grande',
    pt: 'melhor-epoca-ilha-grande',
    es: 'cuando-visitar-ilha-grande',
  },
  faq: {
    en: 'ilha-grande-travel-tips',
    fr: 'infos-pratiques-ilha-grande',
    pt: 'dicas-praticas-ilha-grande',
    es: 'info-practica-ilha-grande',
  },
  food: {
    en: 'where-to-eat-ilha-grande',
    fr: 'ou-manger-ilha-grande',
    pt: 'onde-comer-ilha-grande',
    es: 'donde-comer-ilha-grande',
  },
  itineraries: {
    en: 'ilha-grande-itinerary',
    fr: 'itineraire-ilha-grande',
    pt: 'roteiro-ilha-grande',
    es: 'itinerario-ilha-grande',
  },
  money: {
    en: 'paying-in-ilha-grande',
    fr: 'payer-a-ilha-grande',
    pt: 'como-pagar-ilha-grande',
    es: 'como-pagar-en-ilha-grande',
  },
  arrival: {
    en: 'rio-de-janeiro-to-ilha-grande',
    fr: 'de-rio-de-janeiro-a-ilha-grande',
    pt: 'ilha-grande-saindo-do-rio',
    es: 'ilha-grande-desde-argentina',
  },
  wildlife: {
    en: 'ilha-grande-wildlife',
    fr: 'faune-ilha-grande',
    pt: 'fauna-ilha-grande',
    es: 'animales-ilha-grande',
  },
  thingsToDo: {
    en: 'things-to-do-ilha-grande',
    fr: 'que-faire-ilha-grande',
    pt: 'o-que-fazer-em-ilha-grande',
    es: 'que-hacer-en-isla-grande',
  },
  about: {
    en: 'about',
    fr: 'a-propos',
    pt: 'sobre',
    es: 'acerca-de',
  },
} satisfies Record<string, Record<Lang, string>>;

export type RouteKey = keyof typeof routes;

// Todas las guías, en el orden en que se muestran (menú, footer, home).
// translationKey = el del frontmatter de la guía; label = clave de ui.ts.
export const guideNav: { route: RouteKey; translationKey: string; label: UIKey }[] = [
  { route: 'gettingThere', translationKey: 'getting-there', label: 'nav_getting_there' },
  { route: 'arrival', translationKey: 'arrival', label: 'nav_arrival' },
  { route: 'whereToStay', translationKey: 'where-to-stay', label: 'nav_stay' },
  { route: 'thingsToDo', translationKey: 'things-to-do', label: 'nav_things_to_do' },
  { route: 'beaches', translationKey: 'beaches', label: 'nav_beaches' },
  { route: 'trails', translationKey: 'trails', label: 'nav_trails' },
  { route: 'itineraries', translationKey: 'itineraries', label: 'nav_itineraries' },
  { route: 'wildlife', translationKey: 'wildlife', label: 'nav_wildlife' },
  { route: 'bestTime', translationKey: 'best-time', label: 'nav_best_time' },
  { route: 'food', translationKey: 'food', label: 'nav_food' },
  { route: 'money', translationKey: 'money', label: 'nav_money' },
  { route: 'faq', translationKey: 'faq', label: 'nav_faq' },
  { route: 'about', translationKey: 'about', label: 'nav_about' },
];

// Las guías agrupadas por los tres momentos del viaje (portada, menú y footer).
// title = clave de ui.ts; items = rutas en el orden en que se muestran.
export const journeyMoments: { title: UIKey; items: RouteKey[] }[] = [
  { title: 'journey_before', items: ['bestTime', 'gettingThere', 'arrival', 'money'] },
  { title: 'journey_arrive', items: ['whereToStay', 'food', 'faq'] },
  { title: 'journey_island', items: ['thingsToDo', 'beaches', 'trails', 'itineraries', 'wildlife'] },
];

// Etiqueta corta de una guía según su translationKey (migas de pan).
export const guideLabel = (translationKey: string): UIKey | undefined =>
  guideNav.find((g) => g.translationKey === translationKey)?.label;
