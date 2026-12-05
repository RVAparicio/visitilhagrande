// «Ver en el directorio» de la ficha de una entrada (PostArticle → Ficha).
// SOLO para entradas de lugar único con relación explícita en POST_BY_NUM de
// BeachesDirectory.astro: lopes-mendes ↔ playa nº 16, dois-rios ↔ playa nº 19.
// El resto (remote-beaches, angra-islands…) cubre varias playas a la vez: no
// lleva enlace. Nunca calcularlo por parecido de nombre.
// Los ids praia-16 / praia-19 existen en el hub de Playas de los 4 idiomas
// (verificado sobre el build: /ilha-grande-beaches/, /fr/plages-ilha-grande/,
// /pt/praias-ilha-grande/, /es/playas-ilha-grande/).
import type { Lang } from '../i18n/config';
import { hubLink } from './content';

const DIRECTORY_ANCHOR: Record<string, string> = {
  'lopes-mendes': 'praia-16',
  'dois-rios': 'praia-19',
};

export function directoryHref(translationKey: string, lang: Lang): string | undefined {
  const anchor = DIRECTORY_ANCHOR[translationKey];
  return anchor ? `${hubLink('beaches', lang).href}#${anchor}` : undefined;
}
