import { site } from '../content/site';

const { testimonials, ...rest } = site;
const all = JSON.stringify(site);

describe('site content rules', () => {
  test('banned claims never appear', () => {
    expect(all).not.toMatch(/3,?000/);
    expect(all).not.toMatch(/10\+/);
    expect(all).not.toMatch(/119 ?ms/i);
    expect(all).not.toMatch(/trainee dental nurse/i);
  });
  test('PDFs only for reference letters and the CV', () => {
    const { contact, ...others } = rest;
    expect(JSON.stringify(others)).not.toMatch(/\.pdf/i);
    expect(testimonials.every((t) => t.pdf.endsWith('.pdf'))).toBe(true);
    if (contact.cvPdf) expect(contact.cvPdf).toMatch(/^\/cv\/.+\.pdf$/);
  });
  test('bare "Actuary" never used as a title', () => {
    expect(all.replaceAll("Government Actuary's Department", '')).not.toMatch(/\bActuary\b/);
  });
  test('headline', () => {
    expect(site.profile.name).toBe('Dr Santosh Kumar Sarangapani');
    expect(site.profile.title).toBe('Business-led Actuarial Professional');
    expect(site.profile.subtitle).toBe('Dentist (BDS) · MSc Actuarial Management, Distinction · 11 of 13 IFoA exams');
  });
  test('credentials strip', () => {
    expect(site.credentials).toEqual([
      '11 of 13 IFoA exams',
      'MSc Actuarial Management (Distinction)',
      '8 yrs health & accident insurance',
      'Led national teams',
    ]);
  });
  test('tiles', () => {
    expect(site.tiles.map((t) => t.title)).toEqual(['Technical', 'Commercial', 'Clinical', 'Leadership', 'UK market']);
    expect(site.tiles[0].items).toEqual(expect.arrayContaining(['R', 'Python', 'SQL', 'Excel', 'GLMs', 'GBMs', 'GAMs']));
    site.tiles.forEach((t) => { expect(t.stat).toBeTruthy(); expect(t.statLabel).toBeTruthy(); });
  });
  test('projects', () => {
    expect(site.projects.map((p) => p.id)).toEqual(['provider-pricing', 'fraud', 'auto-adjudication', 'gad', 'pmi']);
    expect(site.projects.map((p) => p.group)).toEqual(['career', 'career', 'career', 'study', 'study']);
    const byId = Object.fromEntries(site.projects.map((p) => [p.id, p]));
    expect(byId['auto-adjudication'].partner).toBe('Vitraya Technologies');
    expect(byId['auto-adjudication'].result).toContain('7.3 milliseconds');
    expect(byId.fraud.partner).toBe('BCG');
    const gad = byId.gad;
    expect(`${gad.problem} ${gad.did} ${gad.result}`).not.toMatch(/\d/);
  });
  test('proof numbers match the agreed figures', () => {
    expect(site.proof.map((p) => p.value)).toEqual(['£10.6M', '28%', '7.3 ms', '11 of 13']);
    expect(site.impact.fraud.at(-1).value).toBe(10.6);
    expect(site.impact.turnaround.after).toBe('7.3 ms');
  });
  test('right to work is always stated', () => {
    expect(site.profile.rightToWork).toBeTruthy();
  });
  test('testimonials', () => {
    expect(site.testimonials.map((t) => t.name)).toEqual(['Subbiah M', 'Mrinal Sinha', 'Dr S. Guru Mageswaran', 'Dr U. Hari Hara Sudan']);
  });
  test('features and contact', () => {
    expect(site.features.businessIdeas).toBe(false);
    expect(site.contact.cvLine).toMatch(/CV/);
  });
});

test('every logo jumps to its own entry on the page', () => {
  const anchors = [...site.experience, ...site.qualifications].map((e) => e.anchor).filter(Boolean);
  site.logos.forEach((l) => expect(anchors).toContain(l.href.slice(1)));
});

test('every qualification has an icon', () => {
  site.qualifications.forEach((q) => expect(q.icon).toBeTruthy());
});
