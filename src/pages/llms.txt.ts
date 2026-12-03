// llms.txt generado desde las colecciones: todas las guías y entradas en inglés
// + las homes de los otros idiomas. Reemplaza al archivo estático de public/.
import type { APIRoute } from 'astro';
import { entryPath, getGuides, getPosts } from '../lib/content';
import { guideNav } from '../i18n/routes';

const HEADER = `# Visit Ilha Grande

> A local, independent, multilingual travel guide to Ilha Grande, Brazil. Written and kept up to date by Ricardo Aparicio, who lives on the island and runs Pousada CostaVerde in Vila do Abraão. Authorship is fully disclosed; recommendations come from first-hand local experience.`;

// Textos que ya tenía el llms.txt a mano (se conservan); las guías nuevas usan
// su título y description del frontmatter.
const KNOWN: Record<string, [string, string]> = {
  'getting-there': ['How to get to Ilha Grande', 'boats, ferries and transfers from Rio de Janeiro, São Paulo, Paraty and Mangaratiba, with times and prices.'],
  'where-to-stay': ['Where to stay', 'honest accommodation options by budget, and which part of Vila do Abraão to choose.'],
  beaches: ['Best beaches', 'Lopes Mendes, Aventureiro, Dois Rios, the snorkelling lagoons and more.'],
  trails: ['Trails and trekking', 'the five best hikes and the full T1–T16 trail network.'],
  'best-time': ['Best time to visit', 'weather, seasons, crowds, prices and festivals.'],
  faq: ['Practical FAQ', 'money, drinking water, internet, the Taxa Viva Angra fee, mosquitoes, power and packing.'],
  food: ['Where to eat', 'the two owner-run restaurants a local would actually send you to — one budget, one to treat yourselves.'],
  about: ['About this guide', 'who writes it, and full disclosure of authorship.'],
};

export const GET: APIRoute = async ({ site }) => {
  const abs = (p: string) => new URL(p, site).href;
  const order = guideNav.map((g) => g.translationKey);
  const guides = (await getGuides())
    .filter((g) => g.data.lang === 'en')
    .sort((a, b) => order.indexOf(a.data.translationKey) - order.indexOf(b.data.translationKey));
  const posts = (await getPosts()).filter((p) => p.data.lang === 'en');

  const lines = [HEADER, '', '## Guides (English)', ''];
  for (const g of guides) {
    const [name, desc] = KNOWN[g.data.translationKey] ?? [g.data.title, g.data.description];
    lines.push(`- [${name}](${abs(entryPath(g))}): ${desc}`);
  }
  if (posts.length) {
    lines.push('', '## Places and boat trips (English)', '');
    for (const p of posts) lines.push(`- [${p.data.title}](${abs(entryPath(p))}): ${p.data.description}`);
  }
  lines.push('', '## Other languages', '', '- French: ' + abs('/fr/'), '- Portuguese: ' + abs('/pt/'), '- Spanish: ' + abs('/es/'), '');
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
