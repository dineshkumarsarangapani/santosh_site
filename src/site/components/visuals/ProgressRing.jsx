import useAnimate from './useAnimate';

// Ring of `total` segments with `done` filled.
export default function ProgressRing({ done, total, title, caption }) {
  const [ref, on] = useAnimate();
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
              className={i < done ? 'ring-seg ring-done' : 'ring-seg'}
              style={{ strokeDasharray: `${seg} ${c - seg}`, strokeDashoffset: -i * (seg + gap), transitionDelay: `${i * 70}ms` }}
            />
          ))}
        </g>
        <text x="90" y="88" textAnchor="middle" className="ring-num">{done}/{total}</text>
        <text x="90" y="110" textAnchor="middle" className="ring-sub">IFoA exams</text>
      </svg>
      {caption && <p className="chart-caption">{caption}</p>}
    </figure>
  );
}
