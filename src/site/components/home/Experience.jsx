import { site } from '../../../content/site';
import Section from './Section';

export default function Experience() {
  return (
    <Section id="career" kicker="Career" title="Experience" className="section-alt">
      <ol className="timeline">
        {site.experience.map((e) => (
          <li key={e.org} id={e.anchor} className="timeline-item">
            <span className="tl-eye" data-look aria-hidden="true"><span className="pupil" /></span>
            <div className="timeline-head">
              <h3>{e.org}</h3>
              <span className="period">{e.period}</span>
            </div>
            <ul className="roles" aria-label={`Roles at ${e.org}`}>
              {e.roles.map((r) => (
                <li key={r.title}>{r.title}{r.period && <span className="period">{' · '}{r.period}</span>}</li>
              ))}
            </ul>
            <ul className="bullets">{e.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
          </li>
        ))}
      </ol>
    </Section>
  );
}
