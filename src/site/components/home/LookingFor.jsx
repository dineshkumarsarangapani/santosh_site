import { site } from '../../../content/site';
import Section from './Section';
import Text from '../Text';

export default function LookingFor() {
  const { roles, summary, where, sectors, availability } = site.lookingFor;
  return (
    <Section id="looking-for" kicker="Next role" title="What I'm looking for" className="section-alt">
      {summary && <p className="looking-summary">{summary}</p>}
      <div className="two-col">
        <ul className="role-list" aria-label="Target roles">
          {roles.map((r) => <li key={r} data-look>{r}</li>)}
        </ul>
        <dl className="facts">
          <div><dt>Where</dt><dd>{where}</dd></div>
          <div><dt>Sectors</dt><dd>{sectors}</dd></div>
          <div><dt>Work status</dt><dd><Text value={site.profile.rightToWork} /></dd></div>
          {availability && <div><dt>Available</dt><dd><Text value={availability} /></dd></div>}
        </dl>
      </div>
    </Section>
  );
}
