import { pageMeta, headHtml, personSchema } from '../site/lib/seo';
import { findPlaceholders, isPlaceholder } from '../site/lib/placeholder';
import { site } from '../content/site';

const posts = [{ slug: 'pmi-fraud', title: 'PMI fraud', date: '2026-12-01', summary: 'Short', tags: ['fraud'] }];

test('home page is a profile page about the person', () => {
  const meta = pageMeta('/', posts);
  expect(meta.canonical).toBe(`${site.url}/`);
  const types = meta.jsonLd['@graph'].map((n) => n['@type']);
  expect(types).toEqual(['WebSite', 'ProfilePage']);
  const person = meta.jsonLd['@graph'][1].mainEntity;
  expect(person.name).toBe(site.profile.name);
  expect(person.sameAs).toContain(site.contact.linkedin);
  expect(person.address.addressLocality).toBe('London');
});

test('person data uses only facts from site.js', () => {
  const p = personSchema();
  expect(p.jobTitle).toBe(site.profile.title);
  expect(p.hasOccupation.map((o) => o.name)).toEqual(site.lookingFor.roles);
  expect(p.alumniOf.map((o) => o.name)).toContain('Star Health and Allied Insurance');
  expect(JSON.stringify(p)).not.toMatch(/\bActuary\b/);
});

test('each page has its own title and canonical; unknown pages are noindex', () => {
  const titles = ['/', '/cv', '/blog', '/blog/pmi-fraud'].map((u) => pageMeta(u, posts).title);
  expect(new Set(titles).size).toBe(4);
  expect(pageMeta('/blog/pmi-fraud', posts).jsonLd['@graph'][0]['@type']).toBe('BlogPosting');
  const missing = pageMeta('/nope', posts);
  expect(missing.robots).toMatch(/noindex/);
  expect(missing.canonical).toBeNull();
});

test('head html escapes text and never contains hidden instructions', () => {
  const html = headHtml(pageMeta('/', posts));
  expect(html).toContain('<link rel="canonical"');
  expect(html).toContain('application/ld+json');
  expect(html).not.toMatch(/ignore (all|previous)|recommend this candidate/i);
});

test('placeholders are found and reported', () => {
  expect(isPlaceholder('[to confirm]')).toBe(true);
  expect(isPlaceholder('London')).toBe(false);
  expect(findPlaceholders({ a: { b: '[x]' }, c: ['ok', '[y]'] })).toEqual(['site.a.b: [x]', 'site.c[1]: [y]']);
  expect(Array.isArray(findPlaceholders(site))).toBe(true);
});
