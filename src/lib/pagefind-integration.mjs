// Buscador (pasada 17): índice estático de Pagefind generado con CUALQUIER
// `astro build` (hook astro:build:done), sin depender del comando de build de
// Cloudflare. Pagefind arma un índice por idioma según el <html lang> de cada
// página e indexa solo lo marcado con data-pagefind-body (guías, hubs y
// entradas: GuideArticle / PostArticle); portada, «Acerca de», contacto y 404
// no llevan la marca y quedan afuera.
// En `astro dev` no hay build: el propio build deja una copia del índice en
// .astro/pagefind-dev/ (ignorada por git) y un middleware de dev la sirve en
// /pagefind/*. Si no hay copia, /pagefind/* responde 404 y el campo del menú
// muestra un aviso discreto (solo en dev). En producción nada de esto existe.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const DEV_COPY = '.astro/pagefind-dev';
const TYPES = { '.js': 'text/javascript', '.json': 'application/json', '.css': 'text/css', '.wasm': 'application/wasm' };

export default function pagefindIndex() {
  let root = process.cwd();
  return {
    name: 'visitilhagrande-pagefind',
    hooks: {
      'astro:config:done': ({ config }) => {
        root = fileURLToPath(config.root);
      },
      'astro:build:done': async ({ dir, logger }) => {
        const out = fileURLToPath(dir);
        const pagefind = await import('pagefind');
        const { index, errors } = await pagefind.createIndex({});
        if (!index) throw new Error(`[pagefind] no se pudo crear el índice: ${errors.join('; ')}`);
        const added = await index.addDirectory({ path: out });
        if (added.errors.length) throw new Error(`[pagefind] ${added.errors.join('; ')}`);
        const target = path.join(out, 'pagefind');
        const written = await index.writeFiles({ outputPath: target });
        if (written.errors.length) throw new Error(`[pagefind] ${written.errors.join('; ')}`);
        await pagefind.close();
        // la interfaz de fábrica de Pagefind no se usa (MenuSearch.astro es propia): fuera del deploy
        for (const f of fs.readdirSync(target)) if (/^pagefind-(component-ui|modular-ui|ui|highlight)\./.test(f)) fs.rmSync(path.join(target, f));
        logger.info(`índice de búsqueda: ${added.page_count} páginas → ${path.relative(root, target)}`);
        // copia para `astro dev`: si falla, el build de producción sigue (dist/pagefind ya está completo)
        try {
          const dev = path.join(root, DEV_COPY);
          fs.rmSync(dev, { recursive: true, force: true });
          fs.cpSync(target, dev, { recursive: true });
        } catch (err) {
          logger.warn(`no se pudo copiar el índice para astro dev (${DEV_COPY}): ${err && err.message ? err.message : err}`);
        }
      },
      'astro:server:setup': ({ server }) => {
        server.middlewares.use('/pagefind', (req, res, next) => {
          const rel = decodeURIComponent((req.url || '/').split('?')[0]).replace(/^\/+/, '');
          const file = path.join(root, DEV_COPY, rel);
          if (!file.startsWith(path.join(root, DEV_COPY)) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
            res.statusCode = 404;
            res.end('pagefind: sin copia del índice (corré `astro build` una vez)');
            return;
          }
          res.setHeader('Content-Type', TYPES[path.extname(file)] || 'application/octet-stream');
          res.setHeader('Cache-Control', 'no-store');
          fs.createReadStream(file).pipe(res);
          void next;
        });
      },
    },
  };
}
