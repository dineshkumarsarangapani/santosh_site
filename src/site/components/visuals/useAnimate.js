import { useRef } from 'react';
import { useInView, usePrefersReducedMotion } from '../../lib/motion';

// Returns [ref, on]: `on` is true while the element is visible (or always when
// motion is reduced). With replay, `on` turns off again when it leaves the
// screen, so the animation plays each time it comes back.
export default function useAnimate({ replay = false } = {}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: !replay, threshold: 0.35 });
  const reduced = usePrefersReducedMotion();
  return [ref, inView || reduced];
}
