import { useRef } from 'react';
import { useInView } from '../lib/motion';

const BITS = 10;

// A gold award badge for his MSc Distinction. It shines now and then, and
// throws a small burst of confetti when it first comes into view and on hover.
export function DistinctionBadge() {
  const ref = useRef(null);
  const seen = useInView(ref, { threshold: 0.6 });
  return (
    <span ref={ref} className={`distinction${seen ? ' is-seen' : ''}`}>
      <svg className="distinction-medal" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M7 2h4l2 5H9zM13 2h4l-2 5h-4z" className="ribbon" />
        <circle cx="12" cy="15" r="7" className="disc" />
        <path d="M12 10.8l1.3 2.6 2.9.4-2.1 2 .5 2.9-2.6-1.4-2.6 1.4.5-2.9-2.1-2 2.9-.4z" className="star" />
      </svg>
      Distinction
      <span className="confetti" aria-hidden="true">
        {Array.from({ length: BITS }, (_, i) => <i key={i} style={{ '--a': `${(360 / BITS) * i}deg`, '--n': i }} />)}
      </span>
    </span>
  );
}

// Shows `text` with the word "Distinction" (and any brackets, dash or comma
// that lead into it) swapped for the badge.
export default function WithDistinction({ text }) {
  const m = String(text).match(/\s*(?:\(|—\s*|,\s*)?Distinction\)?/);
  if (!m) return text;
  return (
    <>
      {text.slice(0, m.index)}{' '}
      <DistinctionBadge />
      {text.slice(m.index + m[0].length)}
    </>
  );
}
