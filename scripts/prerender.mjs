// Runs after `vite build`. Saves every page as finished HTML so search engines
// and AI crawlers that do not run JavaScript still see the full text. Also
// writes sitemap.xml, llms.txt and 404.html.
import { readFile, writeFile, mkdir, rm } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const ssrEntry = join(root, 'dist-ssr', 'entry-server.js');

const { render, routes, posts, site, findPlaceholders } = await import(pathToFileURL(ssrEntry).href);
const template = await readFile(join(dist, 'index.html'), 'utf8');

const page = (url) => {
  const { html, head } = render(url);
  return template
    .replace(/<!--head:start-->[\s\S]*?<!--head:end-->/, head)
    .replace('<!--app-html-->', html);
};

for (const url of routes) {
  const file = url === '/' ? join(dist, 'index.html') : join(dist, url, 'index.html');
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, page(url));
}
await writeFile(join(dist, '404.html'), page('/404'));

// Sitemap: one entry per page, with the build date (or post date).
const today = new Date().toISOString().slice(0, 10);
const lastmod = (url) => posts.find((p) => url === `/blog/${p.slug}`)?.date || today;
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes.map((u) => `  <url><loc>${site.url}${u === '/' ? '/' : u}</loc><lastmod>${lastmod(u)}</lastmod></url>`).join('\n')}
</urlset>
`;
await writeFile(join(dist, 'sitemap.xml'), sitemap);

// llms.txt: a short, factual plain-text summary that AI tools look for.
const { profile, lookingFor, proof, experience, qualifications, contact, tiles } = site;
const llms = `# ${profile.name}

> ${profile.title}, based in ${profile.location}. ${profile.statement}

${profile.pitch}

## Key facts
- Work status: ${profile.rightToWork}
- Target roles: ${lookingFor.roles.join('; ')}
- Looking for: ${lookingFor.summary}
- Location: ${lookingFor.where}
${proof.map((p) => `- ${p.value} ${p.label} (${p.detail})`).join('\n')}

## Experience
${experience.map((e) => `- ${e.org}, ${e.period}: ${e.roles.map((r) => r.title).join('; ')}${e.roles.length > 1 ? ' (latest first)' : ''}`).join('\n')}

## Skills
${tiles.map((t) => `- ${t.title}: ${t.items.join('; ')}`).join('\n')}

## Qualifications
${qualifications.map((q) => `- ${q.title}: ${q.detail}`).join('\n')}

## Pages
- [Home](${site.url}/): profile, results, career, references
- [CV](${site.url}/cv): full CV as plain HTML
${contact.cvPdf ? `- [CV (PDF)](${site.url}${contact.cvPdf})\n` : ''}- [Writing](${site.url}/blog): articles
- [LinkedIn](${contact.linkedin})

## Contact
- Email: ${contact.email}
`;
await writeFile(join(dist, 'llms.txt'), llms);

await rm(join(root, 'dist-ssr'), { recursive: true, force: true });

console.log(`Prerendered ${routes.length} pages, 404.html, sitemap.xml and llms.txt.`);
const todo = findPlaceholders(site);
if (todo.length) {
  console.warn(`\n⚠  ${todo.length} placeholder(s) still in src/content/site.js — confirm before publishing:`);
  todo.forEach((t) => console.warn(`   - ${t}`));
}
