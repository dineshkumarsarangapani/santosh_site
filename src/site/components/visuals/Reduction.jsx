import useAnimate from './useAnimate';
import useProgress from './useProgress';

// A little overshoot, so the column drops and settles.
const settle = (t) => {
  const c = 1.4;
  return 1 + (c + 1) * (t - 1) ** 3 + c * (t - 1) ** 2;
};

// Before and after columns for a percentage cut. "Before" is the old level;
// "After" starts at the same height and drops by `percent`. The part taken
// away becomes a dashed box with a down arrow, and the cut counts down.
export default function Reduction({ title, percent, ariaLabel, caption, tone = 'red' }) {
  const [ref, on] = useAnimate({ replay: true });
  const p = useProgress(on, { delay: 350, duration: 1500, ease: settle });
  const top = 30;
  const base = 122;
  const full = base - top;
  const cut = (full * percent) / 100;
  const drop = cut * p;
  const shown = Math.round(Math.min(percent, Math.max(0, percent * p)));
  const done = p >= 0.98;
  return (
    <figure ref={ref} className={on ? 'chart chart-on' : 'chart'} data-look>
      <figcaption className="chart-title">{title}</figcaption>
      <svg role="img" aria-label={ariaLabel} viewBox="0 0 200 142" className={`reduction ${tone}${done ? ' is-done' : ''}`}>
        <rect x="28" y={top} width="56" height={full} rx="6" className="red-before" />
        <rect x="116" y={top} width="56" height={Math.max(0, drop)} rx="6" className="red-cut" />
        <rect x="116" y={top + drop} width="56" height={full - drop} rx="6" className="red-after" />
        <text x="144" y={top - 9} textAnchor="middle" className="red-num">−{shown}%</text>
        {cut >= 22 && <path d={`M144 ${top + 6}v${cut - 14}m-6 -6l6 6 6-6`} className="red-arrow" />}
        <line x1="20" y1={base} x2="180" y2={base} className="red-axis" />
        <text x="56" y="139" textAnchor="middle" className="red-label">Before</text>
        <text x="144" y="139" textAnchor="middle" className="red-label">After</text>
      </svg>
      {caption && <p className="chart-caption">{caption}</p>}
    </figure>
  );
}
