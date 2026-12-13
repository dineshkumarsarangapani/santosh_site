import { site } from '../../../content/site';
import Section from './Section';
import Text from '../Text';

export default function About() {
  const { paragraphs, outsideWork, photo } = site.about;
  const { lines } = site.clinical;
  return (
    <Section id="about" kicker="About" title="A clinician who moved into insurance">
      <div className="about">
        <div className="about-text">
          {paragraphs.map((p) => <p key={p}>{p}</p>)}
          <h3 className="group-title">Clinical background</h3>
          <ul className="plain-list">{lines.map((l) => <li key={l}>{l}</li>)}</ul>
          {outsideWork && <p className="outside"><Text value={outsideWork} /></p>}
        </div>
        <figure className="about-photo">
          <img src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} loading="lazy" />
        </figure>
      </div>
    </Section>
  );
}
