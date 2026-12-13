import { site } from '../../../content/site';
import Section from './Section';

export default function Skills() {
  return (
    <Section id="skills" kicker="Strengths" title="What I bring">
      <ul className="skills" aria-label="What I bring">
        {site.tiles.map((t) => (
          <li key={t.title}>
            <h3>{t.title}</h3>
            <ul>{t.items.map((i) => <li key={i}>{i}</li>)}</ul>
          </li>
        ))}
      </ul>
    </Section>
  );
}
