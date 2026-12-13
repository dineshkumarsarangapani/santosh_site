// Used only at build time, to save every page as finished HTML.
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import AppRoutes from './site/AppRoutes';
import { pageMeta, headHtml } from './site/lib/seo';
import { posts } from './site/lib/blog';
import { site } from './content/site';
import { findPlaceholders } from './site/lib/placeholder';

export function render(url) {
  const html = renderToString(<StaticRouter location={url}><AppRoutes /></StaticRouter>);
  return { html, head: headHtml(pageMeta(url, posts)) };
}

export const routes = ['/', '/cv', '/blog', ...posts.map((p) => `/blog/${p.slug}`)];
export { posts, site, findPlaceholders };
