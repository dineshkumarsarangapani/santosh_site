import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { site } from '../../content/site';

const links = [
  { to: '/#results', label: 'Results' },
  { to: '/#career', label: 'Career' },
  { to: '/#qualifications', label: 'Qualifications' },
  { to: '/#references', label: 'References' },
  { to: '/#about', label: 'About' },
  { to: '/#contact', label: 'Contact' },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <header className="site-header">
      <div className="container nav-bar">
        <Link to="/" className="brand" onClick={close}>
          <span className="brand-mark" aria-hidden="true" data-look>SK</span>
          <span className="brand-name">{site.profile.name}</span>
        </Link>
        <button
          type="button"
          className="menu-btn"
          aria-expanded={open}
          aria-controls="main-nav"
          aria-label="Menu"
          onClick={() => setOpen((o) => !o)}
        >
          <span /><span /><span />
        </button>
        <nav id="main-nav" aria-label="Main" className={open ? 'nav open' : 'nav'}>
          {links.map((l) => (
            <Link key={l.to} to={l.to} onClick={close}>{l.label}</Link>
          ))}
          <NavLink to="/blog" onClick={close}>Writing</NavLink>
          <NavLink to="/cv" onClick={close} className="nav-cv">CV</NavLink>
        </nav>
      </div>
    </header>
  );
}
