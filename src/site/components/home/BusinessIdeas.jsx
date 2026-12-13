import { site } from '../../../content/site';
import Section from './Section';

// Hidden until site.features.businessIdeas is set to true.
export default function BusinessIdeas() {
  if (!site.features.businessIdeas) return null;
  return (
    <Section id="business-ideas" kicker="Beyond insurance" title="Business ideas">
      <ul>{site.businessIdeas.map((b) => <li key={b.title}>{b.title}</li>)}</ul>
    </Section>
  );
}
