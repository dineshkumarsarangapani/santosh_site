import { render, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import HomePage from '../site/pages/HomePage';

const renderHome = () => render(<MemoryRouter><HomePage /></MemoryRouter>);

test('impact section with labelled charts', () => {
  renderHome();
  const section = document.getElementById('impact');
  expect(within(section).getByRole('heading', { name: 'Track record' })).toBeInTheDocument();
  const figs = within(section).getAllByRole('img');
  const names = figs.map((f) => f.getAttribute('aria-label')).join(' | ');
  ['£0.8M', '£10.6M', '6–8 hours', '7.3 ms', '40%', '14%', '11 of 13 IFoA exams'].forEach((v) => expect(names).toContain(v));
});

test('impact comes before projects', () => {
  renderHome();
  const impact = document.getElementById('impact');
  const projects = document.getElementById('results');
  expect(impact.compareDocumentPosition(projects) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
});

test('captions readable without animation', () => {
  renderHome();
  const section = document.getElementById('impact');
  expect(within(section).getByText(/16% of claims approved automatically/)).toBeInTheDocument();
  expect(within(section).getByText('Fewer payment disputes after provider pricing')).toBeInTheDocument();
});

test('exam progress ring is the first chart', () => {
  renderHome();
  const section = document.getElementById('impact');
  const first = within(section).getAllByRole('img')[0];
  expect(first.getAttribute('aria-label')).toBe('11 of 13 IFoA exams');
});
