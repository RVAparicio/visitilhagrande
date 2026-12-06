// Cards de «Seguir leyendo» en el cuerpo de las entradas (pasada 14).
// Plan a partir del HTML renderizado de la entrada (entry.rendered.html):
// tramos de texto, destino de cada card (lo que el tramo enlaza; si no, una
// entrada del mismo tipo en el orden de las relacionadas) y una firma del
// bloque para que PostBody.astro compruebe que inserta en el mismo lugar.
import type { Post } from './content';
import { entryPath, findPost, POST_ORDER } from './content';
import type { Lang } from '../i18n/config';
import { planCards, topLevelBlocks, tramos } from './post-body';

export interface CardPlan {
  block: number;
  target: Post;
  reason: 'enlace' | 'tipo';
  sig: string;
}

export const blockSig = (html: string) => html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 60);

export function planForPost(entry: Post, posts: Post[], lang: Lang, relatedOrder: Post[]): CardPlan[] {
  const html = entry.rendered?.html ?? '';
  if (!html) return [];
  const blocks = topLevelBlocks(html);
  const withHero = (p?: Post) => (p && p.data.hero && p.id !== entry.id ? p : undefined);
  const byPath = new Map(posts.filter((p) => p.data.lang === lang).map((p) => [entryPath(p), p]));
  const byHref = (href: string) => withHero(byPath.get(href.split('#')[0].split('?')[0]));
  const kind = entry.data.kind;
  const sameKind = [
    ...relatedOrder,
    ...POST_ORDER.map((k) => findPost(posts, k, lang)).filter((p): p is Post => !!p),
  ].filter((p, i, a) => withHero(p) && p.data.kind === kind && a.findIndex((q) => q.id === p.id) === i);
  return planCards(tramos(blocks), byHref, sameKind, (p) => p.data.translationKey).map((c) => ({
    ...c,
    sig: blockSig(blocks[c.block].html),
  }));
}
