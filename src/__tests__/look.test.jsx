import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { startLook } from '../site/lib/look';
import HomePage from '../site/pages/HomePage';

const media = (matches) => (q) => ({ matches: matches(q), media: q, addEventListener() {}, removeEventListener() {} });

afterEach(() => { document.documentElement.classList.remove('look-on'); });

test('stays off on touch screens', () => {
  window.matchMedia = media(() => false);
  const stop = startLook();
  expect(document.documentElement.classList.contains('look-on')).toBe(false);
  stop();
});

test('stays off when the visitor asks for reduced motion', () => {
  window.matchMedia = media((q) => q.includes('pointer: fine') || q.includes('reduce'));
  startLook()();
  expect(document.documentElement.classList.contains('look-on')).toBe(false);
});

test('every home block has something that looks at the mouse', () => {
  render(<MemoryRouter><HomePage /></MemoryRouter>);
  ['impact', 'looking-for', 'results', 'career', 'uk', 'qualifications', 'references', 'about', 'contact'].forEach((id) => {
    expect(document.getElementById(id).querySelector('[data-look]'), id).not.toBeNull();
  });
});
