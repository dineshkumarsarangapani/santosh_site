import { site } from '../../../content/site';
import Section from './Section';

const groups = [
  { key: 'career', title: 'In industry' },
  { key: 'study', title: 'UK study and research' },
];

function Project({ p }) {
  return (
    <article className="project">
      <header>
        <h4>{p.title}</h4>
        <p className="project-org">{p.org}{p.partner && <> · with {p.partner}</>}</p>
      </header>
      <dl>
        <div><dt>Problem</dt><dd>{p.problem}</dd></div>
        <div><dt>What I did</dt><dd>{p.did}</dd></div>
        <div className="result"><dt>Result</dt><dd>{p.result}</dd></div>
      </dl>
    </article>
  );
}

export default function Projects() {
  return (
    <Section id="results" kicker="Selected results" title="What I have delivered">
      {groups.map((g) => (
        <div key={g.key} className="project-group">
          <h3 className="group-title">{g.title}</h3>
          {site.projects.filter((p) => p.group === g.key).map((p) => <Project key={p.id} p={p} />)}
        </div>
      ))}
    </Section>
  );
}
