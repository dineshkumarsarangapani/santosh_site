import { Link } from 'react-router-dom';
import { site } from '../../../content/site';
import Text from '../Text';

export default function Hero() {
  const { profile, credentials, contact } = site;
  return (
    <section className="hero" aria-labelledby="hero-name">
      <div className="container hero-grid">
        <div className="hero-text">
          <p className="kicker">{profile.focus.join(' · ')}</p>
          <h1 id="hero-name">{profile.name}</h1>
          <p className="hero-title">{profile.title}</p>
          <p className="hero-subtitle">{profile.subtitle}</p>
          <p className="hero-statement">{profile.statement}</p>

          <dl className="hero-facts">
            <div><dt>Based in</dt><dd>{profile.location}</dd></div>
            <div><dt>Work status</dt><dd><Text value={profile.rightToWork} /></dd></div>
            <div><dt>Looking for</dt><dd>Pricing, underwriting and actuarial roles in health insurance</dd></div>
          </dl>

          <div className="hero-actions">
            <Link className="btn btn-primary" to="/cv">View my CV</Link>
            <a className="btn btn-secondary" href={`mailto:${contact.email}`}>Email me</a>
            <a className="btn btn-plain" href={contact.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          </div>
        </div>

        <figure className="hero-photo">
          <img
            src={profile.photo.src}
            alt={profile.photo.alt}
            width={profile.photo.width}
            height={profile.photo.height}
            fetchPriority="high"
          />
        </figure>
      </div>

      <div className="container">
        <ul className="cred-line" aria-label="Credentials">
          {credentials.map((c) => <li key={c}>{c}</li>)}
        </ul>
      </div>
    </section>
  );
}
