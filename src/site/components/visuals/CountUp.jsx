import { useEffect, useRef, useState } from 'react';
import { useInView, usePrefersReducedMotion } from '../../lib/motion';

// Animates the first whole number in `text` from 0 up to its value.
export default function CountUp({ text, duration = 1200 }) {
  const ref = useRef(null);
  const inView = useInView(ref);
  const reduced = usePrefersReducedMotion();
  const m = text.match(/\d+/);
  const target = m ? Number(m[0]) : null;
  const [value, setValue] = useState(target);
  const started = useRef(false);

  useEffect(() => {
    if (target === null || reduced || !inView || started.current) return undefined;
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return undefined;
    started.current = true;
    let raf;
    const t0 = performance.now();
    const tick = (now) => {
      const p = Math.min(1, (now - t0) / duration);
      setValue(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    setValue(0);
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, reduced, target, duration]);

  if (target === null) return <span ref={ref}>{text}</span>;
  const before = text.slice(0, m.index);
  const after = text.slice(m.index + m[0].length);
  return (
    <span ref={ref}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">{before}<span className="count-num">{value}</span>{after}</span>
    </span>
  );
}
