import { useEffect, useState } from 'react';
import { usePrefersReducedMotion } from '../../lib/motion';

// A cascading 3D stack of photos. The front card changes every `interval` ms,
// pauses while hovered, and can be chosen with the dots.
export default function PhotoStack({ photos, interval = 4500 }) {
  const [front, setFront] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduced = usePrefersReducedMotion();
  const n = photos.length;

  useEffect(() => {
    if (reduced || paused || n < 2) return undefined;
    const id = setInterval(() => {
      if (!document.hidden) setFront((f) => (f + 1) % n);
    }, interval);
    return () => clearInterval(id);
  }, [reduced, paused, n, interval]);

  return (
    <div className="stack" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="stack-cards">
        {photos.map((p, i) => {
          const pos = (i - front + n) % n; // 0 = front, 1 = next, ...
          return (
            <figure key={p.src} className={`stack-card pos-${Math.min(pos, 3)}${pos === 0 ? ' is-front' : ''}`} aria-hidden={pos !== 0}>
              <img src={p.src} alt={p.alt} width="640" height="800" loading={i === 0 ? 'eager' : 'lazy'} />
            </figure>
          );
        })}
      </div>
      <div className="stack-dots">
        {photos.map((p, i) => (
          <button
            key={p.src}
            type="button"
            aria-label={`Show photo ${i + 1} of ${n}`}
            aria-pressed={i === front}
            className={i === front ? 'on' : ''}
            onClick={() => setFront(i)}
          />
        ))}
      </div>
    </div>
  );
}
