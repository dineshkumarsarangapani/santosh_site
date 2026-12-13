import { Link } from 'react-router-dom';
import { site } from '../../../content/site';
import Section from './Section';
import Text from '../Text';

export default function Contact() {
  const { email, linkedin, location, cvLine, cvPdf } = site.contact;
  return (
    <Section id="contact" kicker="Let's talk" title="Contact">
      <div className="contact">
        <p className="cv-line">{cvLine}</p>
        <div className="contact-actions">
          <Link className="btn btn-gold" to="/cv" data-look="near">View CV</Link>
          {cvPdf && <a className="btn btn-ghost" href={cvPdf} download data-look="near">Download PDF</a>}
        </div>
        <ul className="contact-list">
          <li><span>Email</span><a href={`mailto:${email}`}>{email}</a></li>
          <li><span>LinkedIn</span><a href={linkedin} target="_blank" rel="noreferrer">View my profile</a></li>
          <li><span>Location</span>{location}</li>
          <li><span>Work status</span><Text value={site.profile.rightToWork} /></li>
        </ul>
      </div>
    </Section>
  );
}
