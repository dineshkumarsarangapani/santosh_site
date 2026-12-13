import { site } from '../../../content/site';
import Section from './Section';

export default function Testimonials() {
  return (
    <Section id="references" kicker="References" title="What senior colleagues say">
      <div className="quotes">
        {site.testimonials.map((t) => (
          <article key={t.name} className="quote">
            <blockquote><p>“{t.quote}”</p></blockquote>
            <p className="who"><strong>{t.name}</strong><span>{t.role}, {t.org}</span></p>
            <a className="text-link" href={t.pdf} target="_blank" rel="noreferrer">Read the full reference letter (PDF)</a>
          </article>
        ))}
      </div>
    </Section>
  );
}
