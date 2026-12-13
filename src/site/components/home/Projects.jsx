import { site } from '../../../content/site';
import Section from './Section';
import Icon from '../Icon';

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
                <div className="card-top">
                  <span className="card-badge"><Icon name={p.id} /></span>
                  <h4>{p.title}</h4>
                </div>
                <p className="card-org">{p.org}{p.partner && <> · with <strong>{p.partner}</strong></>}</p>
                <dl>
                  <dt><Icon name="problem" className="dt-icon" />Problem</dt><dd>{p.problem}</dd>
                  <dt><Icon name="did" className="dt-icon" />What I did</dt><dd>{p.did}</dd>
                  <dt><Icon name="result" className="dt-icon" />Result</dt><dd className="result">{p.result}</dd>
                </dl>
              </article>
            ))}
          </div>
        </div>
      ))}
    </Section>
  );
}
