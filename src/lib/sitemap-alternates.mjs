// Arma, para el sitemap, el mapa URL -> versiones en otros idiomas.
// Lee el frontmatter de src/content/{guides,posts} directamente (en astro.config
// todavía no existe getCollection). Agrupa por colección + translationKey.
import fs from 'node:fs';
import path from 'node:path';

const LANGS = ['en', 'fr', 'pt', 'es'];
const localized = (lang, slug) => {
  const clean = slug.replace(/^\/+|\/+$/g, '');
  const prefix = lang === 'en' ? '' : `/${lang}`;
  return clean ? `${prefix}/${clean}/` : `${prefix}/`;
};

function frontmatter(file) {
  const src = fs.readFileSync(file, 'utf8');
  const m = src.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!m) return null;
  // Solo claves de primer nivel ("clave: valor" sin sangría), sin comillas.
  const fields = {};
  for (const line of m[1].split(/\r?\n/)) {
    const kv = line.match(/^([A-Za-z]+):\s*(.*)$/);
    if (kv) fields[kv[1]] = kv[2].replace(/\s+#.*$/, '').trim().replace(/^["']|["']$/g, '');
  }
  const get = (k) => fields[k];
  return { lang: get('lang'), slug: get('slug'), translationKey: get('translationKey'), draft: get('draft') === 'true' };
}

export function sitemapAlternates(site) {
  const groups = [];
  // Homes: misma "página" en los 4 idiomas.
  groups.push(LANGS.map((lang) => ({ lang, url: new URL(localized(lang, ''), site).href })));
  for (const col of ['guides', 'posts']) {
    const dir = path.resolve('src/content', col);
    if (!fs.existsSync(dir)) continue;
    const byKey = new Map();
    for (const f of fs.readdirSync(dir)) {
      if (!/\.mdx?$/.test(f) || f.startsWith('_')) continue;
      const fm = frontmatter(path.join(dir, f));
      if (!fm || fm.draft || !fm.lang || !fm.slug || !fm.translationKey) continue;
      if (!byKey.has(fm.translationKey)) byKey.set(fm.translationKey, []);
      byKey.get(fm.translationKey).push({ lang: fm.lang, url: new URL(localized(fm.lang, fm.slug), site).href });
    }
    groups.push(...byKey.values());
  }
  const map = new Map();
  for (const g of groups) {
    const sorted = LANGS.map((l) => g.find((x) => x.lang === l)).filter(Boolean);
    const en = sorted.find((x) => x.lang === 'en') ?? sorted[0];
    const links = [...sorted, { lang: 'x-default', url: en.url }];
    for (const x of sorted) map.set(x.url, links);
  }
  return map;
}
