import { Link } from 'react-router-dom';
import { site } from '../../../content/site';
import Section from './Section';
import Text from '../Text';

export default function Contact() {
  const { email, linkedin, location, cvLine, cvPdf } = site.contact;
  return (
    <Section id="contact" kicker="Contact" title="Let's talk">
      <div className="two-col">
        <p className="contact-lead">
          I am happy to talk about manager and lead roles in fraud, claims, pricing or underwriting. Email is the quickest way to reach me.
        </p>
        <dl className="facts">
          <div><dt>Email</dt><dd><a href={`mailto:${email}`}>{email}</a></dd></div>
          <div><dt>LinkedIn</dt><dd><a href={linkedin} target="_blank" rel="noreferrer">View my profile</a></dd></div>
          <div><dt>Location</dt><dd>{location}</dd></div>
          <div><dt>Right to work</dt><dd><Text value={site.profile.rightToWork} /></dd></div>
          <div>
            <dt>CV</dt>
            <dd>
              {cvLine}{' '}
              <Link to="/cv">View CV</Link>
              {cvPdf && <> · <a href={cvPdf} download>Download PDF</a></>}
            </dd>
          </div>
        </dl>
      </div>
    </Section>
  );
}
