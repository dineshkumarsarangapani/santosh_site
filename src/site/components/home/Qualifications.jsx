import { site } from '../../../content/site';
import Section from './Section';
import Icon from '../Icon';
import WithDistinction from '../Distinction';

export default function Qualifications() {
  return (
    <Section id="qualifications" kicker="Education" title="Qualifications">
      <ul className="quals">
        {site.qualifications.map((q) => (
          <li key={q.title} id={q.anchor} data-look>
            <span className="qual-badge"><Icon name={q.icon} /></span>
            <div><strong><WithDistinction text={q.title} /></strong><span>{q.detail}</span></div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
