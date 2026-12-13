import { site } from '../../../content/site';
import Section from './Section';
import Text from '../Text';

export default function About() {
  const { paragraphs, outsideWork, photo } = site.about;
  const { lines, note } = site.clinical;
  return (
    <Section id="about" kicker="The clinical edge" title="A clinician who moved into insurance">
      <div className="about">
        <div className="about-text">
          {paragraphs.map((p) => <p key={p}>{p}</p>)}
          <ul className="clinical" aria-label="Clinical background">{lines.map((l) => <li key={l} data-look="near">{l}</li>)}</ul>
          <p className="muted">{note}</p>
          {outsideWork && <p className="outside"><Text value={outsideWork} /></p>}
        </div>
        <figure className="about-photo" data-look>
          <img src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} loading="lazy" />
        </figure>
      </div>
    </Section>
  );
}
