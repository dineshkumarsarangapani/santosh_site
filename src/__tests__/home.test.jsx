import { render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import HomePage from '../site/pages/HomePage';
import { site } from '../content/site';

const renderHome = () => render(<MemoryRouter><HomePage /></MemoryRouter>);
const follows = (a, b) => Boolean(a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING);

// The Distinction badge drops the brackets, dash or comma around the word.
const words = (t) => t.replace(/[(),—]/g, ' ').replace(/\s+/g, ' ').trim();

test('hero headline', () => {
  renderHome();
  expect(screen.getByRole('heading', { level: 1, name: 'Dr Santosh Kumar Sarangapani' })).toBeInTheDocument();
  expect(screen.getByText('Business-led Actuarial Professional')).toBeInTheDocument();
  expect(words(document.querySelector('.hero-subtitle').textContent)).toBe(words(site.profile.subtitle));
  expect(document.querySelector('.hero-subtitle .distinction')).not.toBeNull();
  expect(screen.getByText(site.profile.statement)).toBeInTheDocument();
});

test('hero states location and right to work, and offers CV, email and LinkedIn', () => {
  renderHome();
  const hero = screen.getByRole('heading', { level: 1 }).closest('section');
  expect(within(hero).getByText(site.profile.location)).toBeInTheDocument();
  expect(within(hero).getByText(site.profile.rightToWork)).toBeInTheDocument();
  expect(within(hero).getByRole('link', { name: 'View my CV' })).toHaveAttribute('href', '/cv');
  expect(within(hero).getByRole('link', { name: 'Email me' })).toHaveAttribute('href', `mailto:${site.contact.email}`);
  expect(within(hero).getByRole('link', { name: 'LinkedIn' })).toHaveAttribute('href', site.contact.linkedin);
});

test('placeholder text is marked so it cannot be missed', () => {
  renderHome();
  if (site.profile.rightToWork.startsWith('[')) {
    screen.getAllByText(site.profile.rightToWork).forEach((el) => expect(el).toHaveClass('placeholder'));
  }
});

test('credentials line', () => {
  renderHome();
  const strip = screen.getByRole('list', { name: 'Credentials' });
  const items = within(strip).getAllByRole('listitem').map((li) => words(li.textContent));
  site.credentials.forEach((c) => expect(items.some((t) => t.includes(words(c)))).toBe(true));
});

test('track record comes straight after the hero, with every figure readable as text', () => {
  renderHome();
  const impact = document.getElementById('impact');
  ['£10.6M', '7.3 ms', '40%', '14%'].forEach((v) => expect(impact.textContent).toContain(v));
  expect(follows(screen.getByRole('heading', { level: 1 }), impact)).toBe(true);
});

test('sections appear in the order a recruiter reads', () => {
  renderHome();
  const ids = ['impact', 'looking-for', 'results', 'career', 'uk', 'qualifications', 'references', 'about', 'contact'];
  const els = ids.map((id) => document.getElementById(id));
  els.forEach((el, i) => expect(el, ids[i]).not.toBeNull());
  for (let i = 1; i < els.length; i += 1) expect(follows(els[i - 1], els[i]), `${ids[i - 1]} before ${ids[i]}`).toBe(true);
});

test('target roles are listed', () => {
  renderHome();
  const list = screen.getByRole('list', { name: 'Target roles' });
  expect(within(list).getAllByRole('listitem')).toHaveLength(site.lookingFor.roles.length);
});

test('five projects, pricing first, crediting Vitraya and BCG', () => {
  renderHome();
  const section = document.getElementById('results');
  const articles = within(section).getAllByRole('article');
  expect(articles).toHaveLength(5);
  expect(within(articles[0]).getByText('Provider pricing')).toBeInTheDocument();
  expect(within(section).getAllByText(/Vitraya Technologies/).length).toBeGreaterThan(0);
  expect(within(section).getAllByText(/BCG/).length).toBeGreaterThan(0);
});

test('what I bring shows the five strengths', () => {
  renderHome();
  const tiles = screen.getByRole('list', { name: 'What I bring' });
  const titles = within(tiles).getAllByRole('heading').map((h) => h.textContent);
  expect(titles).toEqual(['Technical', 'Commercial', 'Clinical', 'Leadership', 'UK market']);
});

test('four references each with a reference letter PDF', () => {
  renderHome();
  const section = document.getElementById('references');
  const cards = within(section).getAllByRole('article');
  expect(cards).toHaveLength(4);
  cards.forEach((c) => expect(within(c).getByRole('link', { name: /reference letter/i }).getAttribute('href')).toMatch(/\.pdf$/));
});

test('about covers the clinical background', () => {
  renderHome();
  const about = document.getElementById('about');
  expect(within(about).getByText('Bachelor of Dental Surgery (BDS)')).toBeInTheDocument();
  expect(within(about).queryByText(/GDC registration/)).toBeNull();
  expect(within(about).getByRole('img')).toHaveAttribute('alt', site.about.photo.alt);
});

test('contact has email and CV link, no business ideas section', () => {
  renderHome();
  const contact = document.getElementById('contact');
  expect(within(contact).getByRole('link', { name: site.contact.email })).toHaveAttribute('href', `mailto:${site.contact.email}`);
  expect(within(contact).getByRole('link', { name: 'View CV' })).toHaveAttribute('href', '/cv');
  expect(document.getElementById('business-ideas')).toBeNull();
});
