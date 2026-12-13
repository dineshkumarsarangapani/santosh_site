import { render, screen } from '@testing-library/react';
import HeroScene from '../site/components/visuals/HeroScene';
import Reveal from '../site/components/visuals/Reveal';

test('hero scene is decorative and shows the claims model', () => {
  const { container } = render(<HeroScene />);
  const root = container.firstChild;
  expect(root).toHaveAttribute('aria-hidden', 'true');
  expect(container.textContent).toContain('sm.families.Poisson()');
  expect(container.querySelector('path.dist-curve')).not.toBeNull();
  expect(container.querySelectorAll('rect.hist-bar').length).toBeGreaterThan(8);
});

test('reveal renders its children', () => {
  render(<Reveal><p>inside</p></Reveal>);
  expect(screen.getByText('inside')).toBeInTheDocument();
});

test('hero shows the photo stack inside a 3D tilt wrapper', async () => {
  const { MemoryRouter } = await import('react-router-dom');
  const { default: Hero } = await import('../site/components/home/Hero');
  const { container } = render(<MemoryRouter><Hero /></MemoryRouter>);
  expect(container.querySelectorAll('.hero-photo .stack-card')).toHaveLength(3);
  expect(container.querySelector('.tilt')).not.toBeNull();
});
