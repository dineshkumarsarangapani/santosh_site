import { site } from '../../../content/site';
import Section from './Section';

const groups = [
  { key: 'career', title: 'In industry' },
  { key: 'study', title: 'UK study and research' },
];

export default function Projects() {
  return (
    <Section id="results" kicker="Selected work" title="What I have delivered">
      {groups.map((g) => (
        <div key={g.key} className="project-group">
          <h3 className="group-title">{g.title}</h3>
          <div className="cards">
            {site.projects.filter((p) => p.group === g.key).map((p) => (
              <article key={p.id} className="card project" data-look>
                <h4>{p.title}</h4>
                <p className="card-org">{p.org}{p.partner && <> · with <strong>{p.partner}</strong></>}</p>
                <dl>
                  <dt>Problem</dt><dd>{p.problem}</dd>
                  <dt>What I did</dt><dd>{p.did}</dd>
                  <dt>Result</dt><dd className="result">{p.result}</dd>
                </dl>
              </article>
            ))}
          </div>
        </div>
      ))}
    </Section>
  );
}
