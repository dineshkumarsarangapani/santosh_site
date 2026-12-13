import { render, screen, fireEvent } from '@testing-library/react';
import PhotoStack from '../site/components/visuals/PhotoStack';
import { site } from '../content/site';

test('site lists four photos with alt text, professional one first', () => {
  expect(site.photos.map((p) => p.src)).toEqual([
    '/photos/blazer.jpg', '/photos/bayes.jpg', '/photos/portrait.jpg', '/photos/casual.jpg',
  ]);
  site.photos.forEach((p) => expect(p.alt).toMatch(/Santosh/));
});

test('renders every photo and marks the first as front', () => {
  const { container } = render(<PhotoStack photos={site.photos} />);
  expect(container.querySelectorAll('img')).toHaveLength(4);
  expect(container.querySelector('.stack-card.is-front img').getAttribute('src')).toBe('/photos/blazer.jpg');
});

test('dot buttons bring a chosen photo to the front', () => {
  const { container } = render(<PhotoStack photos={site.photos} />);
  fireEvent.click(screen.getByRole('button', { name: 'Show photo 3 of 4' }));
  expect(container.querySelector('.stack-card.is-front img').getAttribute('src')).toBe('/photos/portrait.jpg');
  expect(screen.getByRole('button', { name: 'Show photo 3 of 4' })).toHaveAttribute('aria-pressed', 'true');
});
