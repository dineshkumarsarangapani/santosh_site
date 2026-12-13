import { useEffect, useState } from 'react';
import { usePrefersReducedMotion } from '../../lib/motion';

const canAnimate = () => typeof window !== 'undefined' && 'IntersectionObserver' in window;

// Counts the first number in `text` from `from` to its value while `on` is
// true, keeping its decimals, and returns the text to show. Before the page
// runs its scripts (and with reduced motion) it returns `text` unchanged, so
// the real figure is always in the HTML.
export default function useTween(text, on, { from = 0, delay = 0, duration = 1100 } = {}) {
  const reduced = usePrefersReducedMotion();
  const m = String(text).match(/\d+(?:\.\d+)?/);
  const target = m ? Number(m[0]) : null;
  const places = m && m[0].includes('.') ? m[0].split('.')[1].length : 0;
  const [value, setValue] = useState(null);

  useEffect(() => {
    if (target === null || reduced || !canAnimate()) { setValue(null); return undefined; }
    if (!on) { setValue(from); return undefined; }
    let raf;
    let t0;
    const tick = (now) => {
      t0 ??= now;
      const p = Math.min(1, Math.max(0, (now - t0 - delay) / duration));
      setValue(from + (target - from) * (1 - (1 - p) ** 3));
      if (p < 1) raf = requestAnimationFrame(tick);
      else setValue(null);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [on, reduced, target, from, delay, duration]);

  if (value === null || target === null) return text;
  return text.slice(0, m.index) + value.toFixed(places) + text.slice(m.index + m[0].length);
}
