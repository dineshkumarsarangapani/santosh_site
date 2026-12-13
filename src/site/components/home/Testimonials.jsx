import { site } from '../../../content/site';
import Section from './Section';

export default function Testimonials() {
  return (
    <Section id="references" kicker="What leaders say" title="References">
      <div className="cards two">
        {site.testimonials.map((t) => (
          <article key={t.name} className="card quote" data-look>
            <blockquote>“{t.quote}”</blockquote>
            <p className="who"><strong>{t.name}</strong><br />{t.role}, {t.org}</p>
            <a className="text-link" href={t.pdf} target="_blank" rel="noreferrer">Read the full reference letter (PDF)</a>
          </article>
        ))}
      </div>
    </Section>
  );
}
