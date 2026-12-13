import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { pageMeta } from '../lib/seo';
import { posts } from '../lib/blog';

// Keeps the title, description and canonical link right when moving between
// pages in the browser. The first load already has them from the build.
function setTag(selector, attr, value, create) {
  let el = document.head.querySelector(selector);
  if (!value) { el?.remove(); return; }
  if (!el) { el = create(); document.head.appendChild(el); }
  el.setAttribute(attr, value);
}

export default function Seo() {
  const { pathname } = useLocation();
  useEffect(() => {
    const meta = pageMeta(pathname, posts);
    document.title = meta.title;
    setTag('meta[name="description"]', 'content', meta.description, () => Object.assign(document.createElement('meta'), { name: 'description' }));
    setTag('meta[name="robots"]', 'content', meta.robots, () => Object.assign(document.createElement('meta'), { name: 'robots' }));
    setTag('link[rel="canonical"]', 'href', meta.canonical, () => Object.assign(document.createElement('link'), { rel: 'canonical' }));
  }, [pathname]);
  return null;
}
