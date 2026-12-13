import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { site } from '../../../content/site';
import Text from '../Text';
import useTilt from '../visuals/useTilt';
import PhotoStack from '../visuals/PhotoStack';
import CountUp from '../visuals/CountUp';
import HeroScene from '../visuals/HeroScene';
import Icon from '../Icon';
import WithDistinction from '../Distinction';

export default function Hero() {
  const { profile, credentials, tiles, contact, photos } = site;
  const heroRef = useRef(null);
  useTilt(heroRef);
  return (
    <section className="hero" aria-labelledby="hero-name" ref={heroRef}>
      <HeroScene />
      <div className="container hero-grid">
        <div className="hero-text">
          <p className="eyebrow">{profile.focus.join(' · ')}</p>
          <h1 id="hero-name">{profile.name}</h1>
          <p className="hero-title">{profile.title}</p>
          <p className="hero-subtitle"><WithDistinction text={profile.subtitle} /></p>
          <p className="hero-statement">{profile.statement}</p>

          <dl className="hero-facts">
            <div><dt>Based in</dt><dd>{profile.location}</dd></div>
            <div><dt>Work status</dt><dd><Text value={profile.rightToWork} /></dd></div>
            <div><dt>Looking for</dt><dd>Actuarial, pricing and health insurance roles</dd></div>
          </dl>

          <div className="hero-actions">
            <Link className="btn btn-primary" to="/cv" data-look="near">View my CV</Link>
            <a className="btn btn-ghost" href={`mailto:${contact.email}`} data-look="near">Email me</a>
            <a className="btn btn-link" href={contact.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          </div>
        </div>
        <div className="hero-photo">
          <div className="tilt">
            <span className="photo-block" aria-hidden="true" />
            <PhotoStack photos={photos} />
          </div>
        </div>
      </div>
      <div className="container">
        <ul className="cred-strip" aria-label="Credentials">
          {credentials.map((c) => <li key={c}>{/Distinction/.test(c) ? <WithDistinction text={c} /> : <CountUp text={c} />}</li>)}
        </ul>
        <ul className="tiles" aria-label="What I bring">
          {tiles.map((t) => (
            <li key={t.title} className="tile" data-look>
              <div className="tile-top">
                <span className="tile-badge"><Icon name={t.title} className="tile-icon" /></span>
                <h3>{t.title}</h3>
              </div>
              <p className="tile-stat"><strong>{t.stat}</strong><span>{t.statLabel}</span></p>
              <ul className="tile-tags">
                {t.items.map((i, n) => <li key={i} style={{ '--n': n }}>{i}</li>)}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
