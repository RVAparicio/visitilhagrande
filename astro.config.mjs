// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import mdx from '@astrojs/mdx';
import rehypeBlog from './src/lib/rehype-blog.mjs';
import { sitemapAlternates, sitemapLastmod } from './src/lib/sitemap-alternates.mjs';
import pagefindIndex from './src/lib/pagefind-integration.mjs';

const SITE = 'https://visitilhagrande.com';

// Versiones por idioma de cada URL, agrupadas por translationKey (no por path:
// los slugs cambian entre idiomas, ej. /ilha-grande-beaches/ ↔ /es/playas-ilha-grande/).
const alternates = sitemapAlternates(SITE);
// <lastmod> = updatedDate de cada guía/entrada (las portadas no tienen fecha propia: sin lastmod).
const lastmods = sitemapLastmod(SITE);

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
    // Buscador del menú: índice de Pagefind al final de cada build (y su copia
    // para astro dev). Ver src/lib/pagefind-integration.mjs.
    pagefindIndex(),
    sitemap({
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
