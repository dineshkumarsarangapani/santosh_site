// Page titles, descriptions and structured data (schema.org JSON-LD), all built
// from site.js so search engines always see the same facts as the page.
import { site } from '../../content/site';
import { isPlaceholder } from './placeholder';

const abs = (path) => `${site.url}${path}`;
const PERSON_ID = abs('/#person');
const SITE_ID = abs('/#website');

const qualificationCredentials = [
  { name: 'MSc Actuarial Management (Distinction)', by: 'Bayes Business School, City St George’s, University of London', category: 'degree' },
  { name: 'MBA, Health Care Management', by: 'Birla Institute of Technology and Science, Pilani', category: 'degree' },
  { name: 'Bachelor of Dental Surgery (BDS)', by: 'Tamil Nadu Government Dental College and Hospital', category: 'degree' },
  { name: 'Fellowship, Insurance Institute of India', by: 'Insurance Institute of India', category: 'professional certification' },
  { name: 'PG Diploma, Clinical Research & Pharmacovigilance', by: 'James Lind Institute', category: 'diploma' },
];

export function personSchema() {
  const { profile, contact, experience, lookingFor, seo } = site;
  return {
    '@type': 'Person',
    '@id': PERSON_ID,
    name: profile.name,
    alternateName: profile.alternateNames,
    honorificPrefix: 'Dr',
    jobTitle: profile.title,
    description: profile.statement,
    url: abs('/'),
    image: abs(profile.photo.src),
    email: `mailto:${contact.email}`,
    sameAs: [contact.linkedin],
    address: { '@type': 'PostalAddress', addressLocality: 'London', addressCountry: 'GB' },
    knowsAbout: seo.knowsAbout,
    seeks: { '@type': 'Demand', description: lookingFor.summary },
    hasOccupation: lookingFor.roles.map((name) => ({
      '@type': 'Occupation',
      name,
      occupationLocation: { '@type': 'City', name: 'London' },
    })),
    hasCredential: qualificationCredentials.map((q) => ({
      '@type': 'EducationalOccupationalCredential',
      name: q.name,
      credentialCategory: q.category,
      recognizedBy: { '@type': 'Organization', name: q.by },
    })),
    alumniOf: [
      ...qualificationCredentials
        .filter((q) => q.category === 'degree')
        .map((q) => ({ '@type': 'CollegeOrUniversity', name: q.by })),
      ...experience
        .filter((e) => !/dental practice/i.test(e.org))
        .map((e) => ({ '@type': 'Organization', name: e.org })),
    ],
    memberOf: { '@type': 'Organization', name: 'Institute and Faculty of Actuaries', description: 'Volunteer, Health and Care Lifelong Learning Committee' },
  };
}

const websiteSchema = () => ({
  '@type': 'WebSite',
  '@id': SITE_ID,
  url: abs('/'),
  name: site.profile.name,
  inLanguage: 'en-GB',
  publisher: { '@id': PERSON_ID },
});

const breadcrumbs = (items) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: abs(path) })),
});

const graph = (...nodes) => ({ '@context': 'https://schema.org', '@graph': nodes });

/** Everything the <head> needs for one page. */
export function pageMeta(pathname, posts = []) {
  const name = site.profile.name;
  const base = {
    image: abs(site.seo.image),
    type: 'website',
    robots: 'index, follow, max-image-preview:large',
  };
  const cleanPath = pathname.replace(/\/+$/, '') || '/';

  if (cleanPath === '/') {
    return {
      ...base,
      title: site.seo.title,
      description: site.seo.description,
      canonical: abs('/'),
      type: 'profile',
      jsonLd: graph(websiteSchema(), {
        '@type': 'ProfilePage',
        '@id': abs('/#profile'),
        url: abs('/'),
        name: site.seo.title,
        isPartOf: { '@id': SITE_ID },
        mainEntity: personSchema(),
        inLanguage: 'en-GB',
      }),
    };
  }

  if (cleanPath === '/cv') {
    const title = `CV — ${name} | Actuarial Analyst, Health Insurance Pricing and PMI`;
    return {
      ...base,
      title,
      description: `CV of ${name}, actuarial analyst in London: MSc Actuarial Management (Distinction), 11 of 13 IFoA exams, eight years in health insurance pricing, claims and fraud.`,
      canonical: abs('/cv'),
      jsonLd: graph({
        '@type': 'ProfilePage',
        url: abs('/cv'),
        name: title,
        isPartOf: { '@id': SITE_ID },
        mainEntity: { '@id': PERSON_ID },
      }, personSchema(), breadcrumbs([['Home', '/'], ['CV', '/cv']])),
    };
  }

  if (cleanPath === '/blog') {
    return {
      ...base,
      title: `Writing — ${name}`,
      description: 'Notes on health insurance, pricing, claims and fraud from a clinician turned actuarial professional.',
      canonical: abs('/blog'),
      jsonLd: graph({
        '@type': 'Blog',
        url: abs('/blog'),
        name: `Writing — ${name}`,
        author: { '@id': PERSON_ID },
        blogPost: posts.map((p) => ({ '@type': 'BlogPosting', headline: p.title, url: abs(`/blog/${p.slug}`), datePublished: p.date || undefined })),
      }, breadcrumbs([['Home', '/'], ['Writing', '/blog']])),
    };
  }

  const m = cleanPath.match(/^\/blog\/([^/]+)$/);
  const post = m && posts.find((p) => p.slug === m[1]);
  if (post) {
    return {
      ...base,
      title: `${post.title} — ${name}`,
      description: post.summary || `${post.title}, by ${name}.`,
      canonical: abs(`/blog/${post.slug}`),
      type: 'article',
      jsonLd: graph({
        '@type': 'BlogPosting',
        headline: post.title,
        description: post.summary || undefined,
        datePublished: post.date || undefined,
        keywords: post.tags.length ? post.tags.join(', ') : undefined,
        url: abs(`/blog/${post.slug}`),
        mainEntityOfPage: abs(`/blog/${post.slug}`),
        image: abs(site.seo.image),
        author: { '@type': 'Person', '@id': PERSON_ID, name, url: abs('/') },
        inLanguage: 'en-GB',
      }, breadcrumbs([['Home', '/'], ['Writing', '/blog'], [post.title, `/blog/${post.slug}`]])),
    };
  }

  return {
    ...base,
    title: `Page not found — ${name}`,
    description: site.seo.description,
    canonical: null,
    robots: 'noindex, follow',
    jsonLd: null,
  };
}

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** The meta as an HTML string, for pages built ahead of time. */
export function headHtml(meta) {
  const { verification } = site.seo;
  const tags = [
    `<title>${esc(meta.title)}</title>`,
    `<meta name="description" content="${esc(meta.description)}" />`,
    `<meta name="robots" content="${meta.robots}" />`,
    `<meta name="author" content="${esc(site.profile.name)}" />`,
    meta.canonical && `<link rel="canonical" href="${meta.canonical}" />`,
    `<meta property="og:type" content="${meta.type}" />`,
    `<meta property="og:site_name" content="${esc(site.profile.name)}" />`,
    `<meta property="og:title" content="${esc(meta.title)}" />`,
    `<meta property="og:description" content="${esc(meta.description)}" />`,
    meta.canonical && `<meta property="og:url" content="${meta.canonical}" />`,
    `<meta property="og:image" content="${meta.image}" />`,
    '<meta property="og:image:width" content="1200" />',
    '<meta property="og:image:height" content="630" />',
    `<meta property="og:image:alt" content="${esc(`${site.profile.name}, ${site.profile.title}`)}" />`,
    '<meta property="og:locale" content="en_GB" />',
    meta.type === 'profile' && '<meta property="profile:first_name" content="Santosh Kumar" />',
    meta.type === 'profile' && '<meta property="profile:last_name" content="Sarangapani" />',
    '<meta name="twitter:card" content="summary_large_image" />',
    `<meta name="twitter:title" content="${esc(meta.title)}" />`,
    `<meta name="twitter:description" content="${esc(meta.description)}" />`,
    `<meta name="twitter:image" content="${meta.image}" />`,
    verification.google && !isPlaceholder(verification.google) && `<meta name="google-site-verification" content="${esc(verification.google)}" />`,
    verification.bing && !isPlaceholder(verification.bing) && `<meta name="msvalidate.01" content="${esc(verification.bing)}" />`,
    meta.jsonLd && `<script type="application/ld+json">${JSON.stringify(meta.jsonLd).replace(/</g, '\\u003c')}</script>`,
  ];
  return tags.filter(Boolean).join('\n    ');
}
