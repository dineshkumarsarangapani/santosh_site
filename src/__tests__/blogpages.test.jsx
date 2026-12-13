import { render, screen } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import BlogIndex from '../site/pages/BlogIndex';
import BlogPost from '../site/pages/BlogPost';

const posts = [
  { slug: 'newer', title: 'Newer', date: '2026-12-01', summary: 'S1', tags: ['pricing'], html: '<p>Hello body</p>' },
  { slug: 'older', title: 'Older', date: '2026-11-01', summary: 'S2', tags: [], html: '<p>B</p>' },
];

const at = (path, el) => render(
  <MemoryRouter initialEntries={[path]}>
    <Routes>
      <Route path="/blog" element={el} />
      <Route path="/blog/:slug" element={el} />
    </Routes>
  </MemoryRouter>,
);

test('empty blog shows coming soon', () => {
  at('/blog', <BlogIndex posts={[]} />);
  expect(screen.getByText('First posts coming soon')).toBeInTheDocument();
});

test('blog index lists posts in order with links', () => {
  at('/blog', <BlogIndex posts={posts} />);
  const links = screen.getAllByRole('link', { name: /Newer|Older/ });
  expect(links.map((l) => l.textContent)).toEqual(['Newer', 'Older']);
  expect(links[0]).toHaveAttribute('href', '/blog/newer');
});

test('unknown slug shows not found with back link', () => {
  at('/blog/nope', <BlogPost posts={posts} />);
  expect(screen.getByRole('heading', { name: 'Post not found' })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Back to blog' })).toHaveAttribute('href', '/blog');
});

test('post page renders body and British date', () => {
  at('/blog/newer', <BlogPost posts={posts} />);
  expect(screen.getByRole('heading', { level: 1, name: 'Newer' })).toBeInTheDocument();
  expect(screen.getByText('Hello body')).toBeInTheDocument();
  expect(screen.getByText('1 December 2026')).toBeInTheDocument();
});
