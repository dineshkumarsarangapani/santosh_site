import { useEffect, useRef } from 'react';
import { site } from '../../../content/site';
import Section from './Section';
import Icon from '../Icon';
import { useInView, usePrefersReducedMotion } from '../../lib/motion';
import { duration } from '../../lib/duration';
import WithDistinction from '../Distinction';

// One job on the timeline. Its eye opens when it scrolls into view.
function Job({ e, i }) {
  const ref = useRef(null);
  const seen = useInView(ref, { threshold: 0.2 });
  const length = duration(e.period);
  const ladder = e.roles.length > 1;
  return (
    <li ref={ref} id={e.anchor} className={`timeline-item${seen ? ' is-seen' : ''}`} style={{ '--i': i }}>
      <span className="tl-eye" data-look aria-hidden="true"><span className="pupil" /></span>
      <div className="job">
        <div className="timeline-head">
          <span className="job-logo" aria-hidden="true">
            {e.logo ? <img src={e.logo} alt="" loading="lazy" /> : <Icon name="Clinical" />}
          </span>
          <div className="job-name">
            <h3>{e.org}</h3>
            <span className="period">
              {e.period}
              {length && <span className="job-length">{length}</span>}
            </span>
          </div>
        </div>
        {e.climb && <p className="job-climb"><span aria-hidden="true">↗</span> {e.climb}</p>}
        <ul className={ladder ? 'roles ladder' : 'roles'} aria-label={`Roles at ${e.org}`}>
          {e.roles.map((r, n) => (
            <li key={r.title} style={{ '--step': e.roles.length - 1 - n }}>
              <WithDistinction text={r.title} />{r.period && <span className="period">{' · '}{r.period}</span>}
            </li>
          ))}
        </ul>
        <ul className="bullets">{e.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
      </div>
    </li>
  );
}

export default function Experience() {
  const line = useRef(null);
  const reduced = usePrefersReducedMotion();

  // Fill the timeline line in red as the reader scrolls down it.
  useEffect(() => {
    const el = line.current;
    if (!el) return undefined;
    if (reduced) { el.style.setProperty('--p', 1); return undefined; }
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const p = (window.innerHeight * 0.6 - r.top) / r.height;
      el.style.setProperty('--p', Math.min(1, Math.max(0, p)).toFixed(3));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(raf);
    };
  }, [reduced]);

  return (
    <Section id="career" kicker="Career" title="Experience" className="section-alt">
      <ol ref={line} className="timeline">
        {site.experience.map((e, i) => <Job key={e.org} e={e} i={i} />)}
      </ol>
    </Section>
  );
}
