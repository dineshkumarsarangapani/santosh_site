import useAnimate from './useAnimate';
import useTween from './useTween';

// Ring of `total` segments: the passed ones light up one by one as the count
// climbs, and the ones still to sit pulse gently.
export default function ProgressRing({ done, total, title, caption }) {
  const [ref, on] = useAnimate({ replay: true });
  const shown = useTween(`${done}/${total}`, on, { duration: done * 120 + 200 });
  const r = 70, c = 2 * Math.PI * r, gap = 6;
  const seg = c / total - gap;
  return (
    <figure ref={ref} className={on ? 'chart chart-on' : 'chart'} data-look>
      <figcaption className="chart-title">{title}</figcaption>
      <svg role="img" aria-label={`${done} of ${total} IFoA exams`} viewBox="0 0 180 180" className="ring">
        <g transform="rotate(-90 90 90)">
          {Array.from({ length: total }, (_, i) => (
            <circle
              key={i}
              cx="90" cy="90" r={r}
              className={i < done ? 'ring-seg ring-done' : 'ring-seg ring-todo'}
              style={{ strokeDasharray: `${seg} ${c - seg}`, strokeDashoffset: -i * (seg + gap), '--i': i }}
            />
          ))}
        </g>
        <text x="90" y="88" textAnchor="middle" className="ring-num">{shown}</text>
        <text x="90" y="110" textAnchor="middle" className="ring-sub">IFoA exams</text>
      </svg>
      <p className="chart-badge" aria-hidden="true" style={{ '--d': `${done * 0.12 + 0.3}s` }}>{total - done} to go</p>
      {caption && <p className="chart-caption">{caption}</p>}
    </figure>
  );
}
