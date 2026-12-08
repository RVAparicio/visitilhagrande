// Definición de las Content Collections y su esquema de validación (Zod).
// Cada artículo es un archivo Markdown/MDX dentro de src/content/<colección>/.
// El esquema es el "guardián": si falta un campo obligatorio, el build falla
// con un mensaje claro en vez de publicar algo roto.
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Un par pregunta/respuesta para el bloque FAQ (se convierte en FAQPage JSON-LD).
const faqItem = z.object({
  q: z.string(),
  a: z.string(),
  // Enlaces opcionales (ej. ficha de Google Maps de un lugar): Faq.astro los
  // muestra debajo de la respuesta; el JSON-LD FAQPage no los usa (text sin enlaces).
  links: z.array(z.object({ label: z.string(), url: z.string().url() })).optional(),
});

// Topes de SEO (Google corta más allá). El título de las entradas y la descripción
// de guías y entradas; en las guías el tope va sobre el título EFECTIVO del
// <title> (seoTitle ?? title), porque su `title` es también el H1 y no se toca.
const titleField = z.string().max(60, 'title: máximo 60 caracteres');
const descriptionField = z
  .string()
  .min(130, 'description: mínimo 130 caracteres')
  .max(158, 'description: máximo 158 caracteres');

const lang = z.enum(['en', 'fr', 'pt', 'es']);

// Campos comunes a todas las colecciones.
const baseFields = {
  title: z.string(),
  description: descriptionField,
  lang,
  // Slug localizado de ESTA versión (sin prefijo de idioma).
  // Ej: 'how-to-get-to-ilha-grande' / 'comment-aller-a-ilha-grande'.
  slug: z.string(),
  // Clave que vincula las 4 versiones de un mismo artículo entre idiomas.
  // Las 4 traducciones comparten el MISMO translationKey.
  translationKey: z.string(),
  updatedDate: z.coerce.date(),
  author: z.string().default('Ricardo Aparicio'),
  faq: z.array(faqItem).optional(),
  // Si está en true, no se publica (sirve para borradores).
  draft: z.boolean().default(false),
};

// Guías: las páginas pilar tipo artículo (cómo llegar, dónde dormir, etc.).
// Playas y Senderos son además "hubs": muestran tarjetas hacia las entradas.
const guides = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/guides' }),
  schema: z.object({
    ...baseFields,
    // Fecha de publicación (primer commit del archivo). Opcional: sin ella
    // (About), el JSON-LD usa updatedDate como antes.
    publishedDate: z.coerce.date().optional(),
    // Título para Google y la pestaña (<title>) cuando el H1 (`title`) es más
    // largo: el H1, el headline del JSON-LD, og:title, menú y cards siguen con `title`.
    seoTitle: titleField.optional(),
  }).superRefine((d, ctx) => {
    const t = d.seoTitle ?? d.title;
    if (t.length > 60) {
      ctx.addIssue({ code: 'custom', path: [d.seoTitle ? 'seoTitle' : 'title'], message: `título del <title> de ${t.length} caracteres (máximo 60): agregá un seoTitle más corto` });
    }
  }),
});

// Entradas del blog: una por lugar/tema (src/content/posts/<translationKey>.<lang>.md).
// Contrato completo en el PLAN del rediseño. Los archivos que empiezan con "_" se ignoran.
const hub = z.enum(['beaches', 'trails']);
const words = (s: string) => s.trim().split(/\s+/).filter(Boolean).length;

const posts = defineCollection({
  loader: glob({
    pattern: '**/[^_]*.{md,mdx}',
    base: './src/content/posts',
    // id = nombre de archivo (<translationKey>.<lang>): el slug se repite entre
    // idiomas (ej. lopes-mendes-ilha-grande) y no sirve como id.
    generateId: ({ entry }) => entry.replace(/\.mdx?$/, ''),
  }),
  schema: ({ image }) =>
    z
      .object({
        title: titleField,
        description: descriptionField,
        lang,
        slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'slug: solo minúsculas, números y guiones'),
        translationKey: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
        kind: z.enum(['beach', 'trail', 'tour']),
        // Hubs donde aparece la tarjeta; el primero es el principal (migas, "volver a").
        hubs: z.array(hub).min(1),
        // id EXACTO del ancla vieja en cada hub (va como id del título de la tarjeta).
        hubAnchors: z.object({ beaches: z.string().optional(), trails: z.string().optional() }).default({}),
        // Nombre corto del lugar para "Leer más sobre <lugar>" (opcional: si falta,
        // se usa el título hasta la primera coma o dos puntos).
        place: z.string().optional(),
        excerpt: z.string().max(150, 'excerpt: máximo 150 caracteres'),
        summary: z.string().refine((s) => words(s) >= 50 && words(s) <= 90, 'summary: entre 50 y 90 palabras'),
        facts: z.array(z.object({ label: z.string(), value: z.string() })).min(3).max(5),
        // Foto principal (ruta relativa desde src/content/posts/). Opcional: sin foto,
        // la entrada no muestra hero y las tarjetas usan la variante tipográfica.
        hero: image().optional(),
        heroAlt: z.string().optional(),
        related: z.array(z.string()).max(3).default([]),
        author: z.string().default('Ricardo Aparicio'),
        publishedDate: z.coerce.date(),
        updatedDate: z.coerce.date(),
        faq: z.array(faqItem).optional(),
        draft: z.boolean().default(false),
      })
      .refine((d) => d.hubs.every((h) => d.hubAnchors[h]), {
        message: 'hubAnchors: falta el ancla de algún hub listado en hubs',
        path: ['hubAnchors'],
      })
      .refine((d) => !d.hero || !!d.heroAlt, { message: 'heroAlt: obligatorio si hay hero', path: ['heroAlt'] }),
});

export const collections = { guides, posts };
