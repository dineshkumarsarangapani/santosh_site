import { site } from '../../../content/site';
import Section from './Section';

export default function UkFit() {
  const { title, paragraphs } = site.ukFit;
  return (
    <Section id="uk" kicker="UK market" title={title}>
      <div className="prose">{paragraphs.map((p) => <p key={p}>{p}</p>)}</div>
    </Section>
  );
}
