import { site } from '../../../content/site';
import Section from './Section';
import Text from '../Text';
import Icon from '../Icon';

// An icon for each target role, picked from words in its title.
const roleIcon = (r) => {
  if (/R&D|research/i.test(r)) return 'rnd';
  if (/pricing/i.test(r)) return 'pricing';
  if (/strateg/i.test(r)) return 'strategy';
  if (/PMI|health/i.test(r)) return 'health';
  if (/associate/i.test(r)) return 'associate';
  return 'analyst';
};

export default function LookingFor() {
  const { roles, summary, where, sectors, availability } = site.lookingFor;
  return (
    <Section id="looking-for" kicker="Next role" title="What I'm looking for" className="section-alt">
      {summary && <p className="looking-summary">{summary}</p>}
      <div className="two-col">
        <ul className="role-list" aria-label="Target roles">
          {roles.map((r) => (
            <li key={r} data-look><span className="role-icon"><Icon name={roleIcon(r)} /></span>{r}</li>
          ))}
        </ul>
        <dl className="facts">
          <div><dt><Icon name="where" className="fact-icon" />Where</dt><dd>{where}</dd></div>
          <div><dt><Icon name="sectors" className="fact-icon" />Sectors</dt><dd>{sectors}</dd></div>
          <div><dt><Icon name="visa" className="fact-icon" />Work status</dt><dd><Text value={site.profile.rightToWork} /></dd></div>
          {availability && <div><dt><Icon name="calendar" className="fact-icon" />Available</dt><dd><Text value={availability} /></dd></div>}
        </dl>
      </div>
    </Section>
  );
}
