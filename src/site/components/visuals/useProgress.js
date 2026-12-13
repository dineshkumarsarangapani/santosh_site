import { useEffect, useState } from 'react';
import { usePrefersReducedMotion } from '../../lib/motion';

const easeOut = (p) => 1 - (1 - p) ** 3;
const canAnimate = () => typeof window !== 'undefined' && 'IntersectionObserver' in window;

// Runs from 0 to 1 (eased) while `on` is true, after `delay` ms. Returns 1
// before scripts run, with reduced motion and once finished, so the final
// picture is what lands in the HTML. Returns 0 while waiting off screen.
export default function useProgress(on, { delay = 0, duration = 1100, ease = easeOut } = {}) {
  const reduced = usePrefersReducedMotion();
  const [p, setP] = useState(1);

  useEffect(() => {
    if (reduced || !canAnimate()) { setP(1); return undefined; }
    if (!on) { setP(0); return undefined; }
    let raf;
    let t0;
    const tick = (now) => {
      t0 ??= now;
      const t = Math.min(1, Math.max(0, (now - t0 - delay) / duration));
      setP(ease(t));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [on, reduced, delay, duration, ease]);

  return p;
}
