import { Link } from 'react-router-dom';
import { site } from '../../content/site';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p>{site.profile.name} · {site.profile.location}</p>
        <p>
          <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
          {' · '}
          <a href={site.contact.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          {' · '}
          <Link to="/cv">CV</Link>
          {' · '}
          <Link to="/blog">Writing</Link>
        </p>
      </div>
    </footer>
  );
}
