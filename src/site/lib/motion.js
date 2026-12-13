import { useEffect, useState } from 'react';

const hasIO = () => typeof window !== 'undefined' && 'IntersectionObserver' in window;

// Both hooks start false so the HTML built ahead of time matches the first
// browser render; the real value is set after the page has loaded.
export function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (!mq) return undefined;
    const on = () => setReduced(mq.matches);
    on();
    mq.addEventListener?.('change', on);
    return () => mq.removeEventListener?.('change', on);
  }, []);
  return reduced;
}

export function useInView(ref, { once = true, threshold = 0.15 } = {}) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    if (!hasIO() || !ref.current) { setInView(true); return undefined; }
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setInView(true);
        if (once) io.disconnect();
      } else if (!once) {
        setInView(false);
      }
    }, { threshold });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [ref, once, threshold]);
  return inView;
}
