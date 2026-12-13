import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { site } from '../../content/site';
import Text from '../components/Text';

// A plain, printable CV built from the same facts as the home page.
export default function CvPage() {
  const { profile, contact, experience, qualifications, tiles, projects, proof } = site;
  // The phone number is passed in only when scripts/cv-pdf.mjs prints the PDF,
  // so it never appears in the site's HTML.
  const [phone, setPhone] = useState('');
  useEffect(() => {
    setPhone(new URLSearchParams(window.location.search).get('phone') || '');
  }, []);
  return (
    <article className="cv container narrow">
      <div className="cv-actions no-print">
        <Link className="text-link" to="/">← Back to home</Link>
        <span>
          {contact.cvPdf && <a className="btn btn-secondary" href={contact.cvPdf} download>Download PDF</a>}
          <button type="button" className="btn btn-primary" onClick={() => window.print()}>Print or save as PDF</button>
        </span>
      </div>

      <header className="cv-head">
        <h1>{profile.name}</h1>
        <div className="cv-id">
          <p className="cv-title">{profile.title}</p>
          <p className="cv-subtitle">{profile.subtitle}</p>
          <p className="cv-rtw"><Text value={profile.rightToWork} /></p>
        </div>
        <ul className="cv-contact" aria-label="Contact details">
          <li>{profile.location}</li>
          {phone && <li><a href={`tel:${phone.replace(/\s/g, '')}`}>{phone}</a></li>}
          <li><a href={`mailto:${contact.email}`}>{contact.email}</a></li>
          <li><a href={contact.linkedin}>{contact.linkedin.replace(/^https?:\/\/(www\.)?/, '')}</a></li>
          <li><a href={site.url}>{site.url.replace(/^https?:\/\//, '')}</a></li>
        </ul>
      </header>

      <section aria-labelledby="cv-profile">
        <h2 id="cv-profile">Profile</h2>
        <p>{profile.cvSummary}</p>
        <p><strong>Target roles:</strong> {site.lookingFor.roles.join(', ')}.</p>
      </section>

      <section aria-labelledby="cv-results">
        <h2 id="cv-results">Key results</h2>
        <ul>
          {proof.map((p) => <li key={p.value}><strong>{p.value}</strong> {p.label} ({p.detail}).</li>)}
          {projects.filter((p) => p.id === 'provider-pricing').map((p) => (
            <li key={p.id}><strong>{p.title}:</strong> {p.result}</li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="cv-experience">
        <h2 id="cv-experience">Experience</h2>
        {experience.map((e) => (
          <div key={e.org} className="cv-job">
            <h3>{e.org} <span className="cv-period">{e.period}</span></h3>
            <ul className="cv-roles">
              {e.roles.map((r) => <li key={r.title}>{r.title}{r.period && <span className="cv-period">{'\u00a0· '}{r.period}</span>}</li>)}
            </ul>
            <ul>{e.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
          </div>
        ))}
      </section>

      <section aria-labelledby="cv-projects">
        <h2 id="cv-projects">UK study and research</h2>
        <ul>
          {projects.filter((p) => p.group === 'study').map((p) => (
            <li key={p.id}><strong>{p.title}</strong> ({p.org}): {p.did}</li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="cv-skills">
        <h2 id="cv-skills">Skills</h2>
        <ul>
          {tiles.map((t) => <li key={t.title}><strong>{t.title}:</strong> {t.items.join('; ')}</li>)}
        </ul>
      </section>

      <section aria-labelledby="cv-quals">
        <h2 id="cv-quals">Education and qualifications</h2>
        <ul>
          {qualifications.map((q) => <li key={q.title}><strong>{q.title}</strong>, {q.detail}</li>)}
        </ul>
      </section>

      <section aria-labelledby="cv-refs">
        <h2 id="cv-refs">References</h2>
        <p>
          {site.testimonials.map((t) => `${t.name}, ${t.role}, ${t.org}`).join('; ')}.
          {' '}Reference letters: <Link to="/#references">{site.url.replace(/^https?:\/\//, '')}/#references</Link>
        </p>
      </section>
    </article>
  );
}
