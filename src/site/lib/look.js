// Playful "turning heads": every element marked data-look gets two CSS
// variables, --lx and --ly (-1 to 1), pointing from its centre to the mouse.
// CSS uses them to lean cards, turn badges, move pupils and so on.
//   data-look        reacts to the mouse anywhere on screen
//   data-look="near" reacts only when the mouse is close (magnetic buttons)
// Off for touch screens and for visitors who ask for reduced motion.
const clamp = (v) => Math.max(-1, Math.min(1, v));

export function startLook() {
  if (typeof window === 'undefined' || !window.matchMedia) return () => {};
  const fine = window.matchMedia('(pointer: fine)').matches;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!fine || reduced || !('IntersectionObserver' in window)) return () => {};

  document.documentElement.classList.add('look-on');
  const seen = new WeakSet();
  const visible = new Set();
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)));
  });
  const scan = () => document.querySelectorAll('[data-look]').forEach((el) => {
    if (!seen.has(el)) { seen.add(el); io.observe(el); }
  });
  scan();
  const mo = new MutationObserver(scan);
  mo.observe(document.body, { childList: true, subtree: true });

  let x = window.innerWidth / 2;
  let y = window.innerHeight / 3;
  let raf = 0;
  const update = () => {
    raf = 0;
    visible.forEach((el) => {
      const r = el.getBoundingClientRect();
      const dx = x - (r.left + r.width / 2);
      const dy = y - (r.top + r.height / 2);
      let lx;
      let ly;
      if (el.dataset.look === 'near') {
        const reach = Math.max(r.width, r.height) / 2 + 90;
        const inside = Math.hypot(dx, dy) < reach;
        lx = inside ? dx / reach : 0;
        ly = inside ? dy / reach : 0;
      } else {
        lx = dx / (window.innerWidth / 2);
        ly = dy / (window.innerHeight / 2);
      }
      el.style.setProperty('--lx', clamp(lx).toFixed(3));
      el.style.setProperty('--ly', clamp(ly).toFixed(3));
    });
  };
  const kick = () => { if (!raf) raf = requestAnimationFrame(update); };
  const move = (e) => { x = e.clientX; y = e.clientY; kick(); };
  window.addEventListener('pointermove', move, { passive: true });
  window.addEventListener('scroll', kick, { passive: true });
  kick();

  return () => {
    window.removeEventListener('pointermove', move);
    window.removeEventListener('scroll', kick);
    io.disconnect();
    mo.disconnect();
    cancelAnimationFrame(raf);
    document.documentElement.classList.remove('look-on');
  };
}
