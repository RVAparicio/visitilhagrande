// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import mdx from '@astrojs/mdx';
import rehypeBlog from './src/lib/rehype-blog.mjs';
import { sitemapAlternates, sitemapLastmod } from './src/lib/sitemap-alternates.mjs';
import pagefindIndex from './src/lib/pagefind-integration.mjs';
import { rename, rm } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const SITE = 'https://visitilhagrande.com';

// Versiones por idioma de cada URL, agrupadas por translationKey (no por path:
// los slugs cambian entre idiomas, ej. /ilha-grande-beaches/ ↔ /es/playas-ilha-grande/).
const alternates = sitemapAlternates(SITE);
// <lastmod> = updatedDate de cada guía/entrada (las portadas no tienen fecha propia: sin lastmod).
const lastmods = sitemapLastmod(SITE);

// 404 por idioma: Astro genera /es/404/index.html, pero Cloudflare Static Assets
// (not_found_handling: "404-page") busca la 404.html más cercana subiendo por las
// carpetas. Al terminar el build se mueve a /es/404.html (ídem fr y pt).
const localized404 = {
  name: 'visitilhagrande-404-por-idioma',
  hooks: {
    'astro:build:done': async ({ dir }) => {
      const dist = fileURLToPath(dir);
      for (const l of ['es', 'fr', 'pt']) {
        await rename(`${dist}${l}/404/index.html`, `${dist}${l}/404.html`);
        await rm(`${dist}${l}/404`, { recursive: true });
      }
    },
  },
};

// https://astro.build/config
export default defineConfig({
  // Dominio final del sitio. Se usa para generar URLs absolutas
  // en el sitemap, el hreflang y los datos estructurados (JSON-LD).
  site: SITE,

  // Configuración de los 4 idiomas.
  // prefixDefaultLocale: false  ->  el inglés vive en la raíz "/"
  // (sin "/en/"), y los demás idiomas en su subcarpeta.
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'fr', 'pt', 'es'],
    routing: {
      prefixDefaultLocale: false,
    },
  },

  markdown: {
    // Tablas con scroll propio + avisos "qué evitar" (ver src/lib/rehype-blog.mjs).
    // MDX hereda esta configuración.
    rehypePlugins: [rehypeBlog],
  },

  integrations: [
    mdx(),
    localized404,
    // Buscador del menú: índice de Pagefind al final de cada build (y su copia
    // para astro dev). Ver src/lib/pagefind-integration.mjs.
    pagefindIndex(),
    sitemap({
      // Las 404 por idioma no van al sitemap.
      filter: (page) => !/\/404\/?$/.test(page),
      // Cada URL lleva sus <xhtml:link rel="alternate" hreflang> (+ x-default)
      // calculados desde el frontmatter de las colecciones, y su <lastmod>.
      serialize(item) {
        const links = alternates.get(item.url);
        if (links) item.links = links;
        const lastmod = lastmods.get(item.url);
        if (lastmod) item.lastmod = lastmod;
        return item;
      },
    }),
  ],
});
