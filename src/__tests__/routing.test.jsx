import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import AppRoutes from '../site/AppRoutes';

const renderAt = (path) => render(<MemoryRouter initialEntries={[path]}><AppRoutes /></MemoryRouter>);

test('nav links to Writing and the CV page', () => {
  renderAt('/');
  const nav = screen.getByRole('navigation', { name: /main/i });
  const byText = (t) => Array.from(nav.querySelectorAll('a')).find((a) => a.textContent === t);
  expect(byText('Writing')).toHaveAttribute('href', '/blog');
  expect(byText('CV')).toHaveAttribute('href', '/cv');
});

test('nav anchors all point at sections on the home page', () => {
  renderAt('/');
  const nav = screen.getByRole('navigation', { name: /main/i });
  Array.from(nav.querySelectorAll('a[href^="/#"]')).forEach((a) => {
    expect(document.getElementById(a.getAttribute('href').slice(2))).not.toBeNull();
  });
});

test('CV page shows the CV with contact details and print button', () => {
  renderAt('/cv');
  expect(screen.getByRole('heading', { level: 1, name: 'Dr Santosh Kumar Sarangapani' })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Experience' })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /print or save as pdf/i })).toBeInTheDocument();
});

test('nav never mentions business ideas', () => {
  renderAt('/');
  const nav = screen.getByRole('navigation', { name: /main/i });
  expect(nav.textContent).not.toMatch(/business/i);
});

test('unknown route shows Page not found', () => {
  renderAt('/random');
  expect(screen.getByRole('heading', { name: 'Page not found' })).toBeInTheDocument();
});

test('menu button toggles aria-expanded', () => {
  renderAt('/');
  const btn = screen.getByRole('button', { name: /menu/i });
  expect(btn).toHaveAttribute('aria-expanded', 'false');
  fireEvent.click(btn);
  expect(btn).toHaveAttribute('aria-expanded', 'true');
});
