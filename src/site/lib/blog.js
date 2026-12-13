import { marked } from 'marked';

export function parseFrontMatter(raw) {
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!m) return { data: {}, body: raw };
  const data = {};
  for (const line of m[1].split(/\r?\n/)) {
    const i = line.indexOf(':');
    if (i < 1) continue;
    const key = line.slice(0, i).trim();
    let value = line.slice(i + 1).trim();
    if (/^\[.*\]$/.test(value)) {
      value = value.slice(1, -1).split(',').map((s) => s.trim()).filter(Boolean);
    } else if (value === 'true' || value === 'false') {
      value = value === 'true';
    } else {
      value = value.replace(/^["']|["']$/g, '');
    }
    data[key] = value;
  }
  return { data, body: m[2] };
}

export function buildPosts(files) {
  return Object.entries(files)
    .map(([path, raw]) => {
      const slug = path.split('/').pop().replace(/\.md$/, '');
      const { data, body } = parseFrontMatter(raw);
      const date = data.date && !Number.isNaN(Date.parse(data.date)) ? data.date : null;
      return {
        slug,
        title: data.title || slug,
        date,
        summary: data.summary || '',
        tags: Array.isArray(data.tags) ? data.tags : [],
        draft: data.draft === true,
        html: marked.parse(body),
      };
    })
    .filter((p) => !p.draft)
    .sort((a, b) => {
      if (a.date && b.date) return b.date.localeCompare(a.date);
      if (a.date) return -1;
      if (b.date) return 1;
      return a.slug.localeCompare(b.slug);
    });
}

const files = import.meta.glob('../../content/blog/*.md', { query: '?raw', import: 'default', eager: true });
export const posts = buildPosts(files);

export function getPost(slug, list = posts) {
  return list.find((p) => p.slug === slug);
}
