import { site } from '../../../content/site';
import Section from './Section';

export default function Experience() {
  return (
    <Section id="career" kicker="Career" title="Experience">
      <ol className="timeline">
        {site.experience.map((e) => (
          <li key={e.org} className="timeline-item">
            <p className="timeline-date">{e.period}</p>
            <div className="timeline-body">
              <h3>{e.org}</h3>
              <ul className="roles" aria-label={`Roles at ${e.org}`}>
                {e.roles.map((r) => (
                  <li key={r.title}>
                    <span className="role-title">{r.title}</span>
                    {r.period && <span className="role-period">{r.period}</span>}
                  </li>
                ))}
              </ul>
              <ul className="bullets">{e.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
