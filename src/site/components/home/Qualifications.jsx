import { site } from '../../../content/site';
import Section from './Section';

export default function Qualifications() {
  return (
    <Section id="qualifications" kicker="Education" title="Qualifications">
      <ul className="quals">
        {site.qualifications.map((q) => (
          <li key={q.title} id={q.anchor} data-look><strong>{q.title}</strong><span>{q.detail}</span></li>
        ))}
      </ul>
    </Section>
  );
}
