import { useEffect } from 'react';
import { usePrefersReducedMotion } from '../../lib/motion';

// Pointer-driven 3D tilt and parallax. Writes CSS variables on `areaRef`:
// --rx/--ry (degrees) for the portrait and --px/--py (-1..1) for parallax layers.
export default function useTilt(areaRef, { max = 10 } = {}) {
  const reduced = usePrefersReducedMotion();
  useEffect(() => {
    const el = areaRef.current;
    const fine = window.matchMedia?.('(pointer: fine)').matches;
    if (!el || reduced || !fine) return undefined;
    let raf = 0;
    let tx = 0, ty = 0, cx = 0, cy = 0;
    const loop = () => {
      cx += (tx - cx) * 0.08;
      cy += (ty - cy) * 0.08;
      el.style.setProperty('--px', cx.toFixed(3));
      el.style.setProperty('--py', cy.toFixed(3));
      el.style.setProperty('--ry', `${(cx * max).toFixed(2)}deg`);
      el.style.setProperty('--rx', `${(-cy * max).toFixed(2)}deg`);
      raf = Math.abs(tx - cx) + Math.abs(ty - cy) > 0.001 ? requestAnimationFrame(loop) : 0;
    };
    const move = (e) => {
      const r = el.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width) * 2 - 1;
      ty = ((e.clientY - r.top) / r.height) * 2 - 1;
      if (!raf) raf = requestAnimationFrame(loop);
    };
    const leave = () => { tx = 0; ty = 0; if (!raf) raf = requestAnimationFrame(loop); };
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', leave);
    return () => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', leave); cancelAnimationFrame(raf); };
  }, [areaRef, reduced, max]);
}
