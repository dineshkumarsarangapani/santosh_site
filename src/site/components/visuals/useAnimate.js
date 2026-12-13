import { useRef } from 'react';
import { useInView, usePrefersReducedMotion } from '../../lib/motion';

// Returns [ref, on]: `on` is true once the element is visible (or immediately when motion is reduced).
export default function useAnimate() {
  const ref = useRef(null);
  const inView = useInView(ref);
  const reduced = usePrefersReducedMotion();
  return [ref, inView || reduced];
}
