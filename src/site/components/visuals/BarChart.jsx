import useAnimate from './useAnimate';
import useTween from './useTween';

// Horizontal bars that grow one after another. Each bar: {label, value,
// display, tone, from}. `from` is where the bar starts (in % of the longest),
// so a fall can start full and shrink. `count` makes the value count up.
// `badge` pops in once the bars have settled.
function Bar({ b, i, max, on, count }) {
  const shown = useTween(b.display, on && count, { delay: i * 600, duration: 1000 });
  const w = Math.max(2, (b.value / max) * 100);
  return (
    <div className="bar-row" style={{ '--i': i }}>
      <span className="bar-label">{b.label}</span>
      <span className="bar-track">
        <span className={`bar-fill ${b.tone || ''}`} style={{ '--w': `${w}%`, '--from': `${b.from ?? 0}%` }} />
      </span>
      <span className="bar-value">{count ? shown : b.display}</span>
    </div>
  );
}

export default function BarChart({ title, bars, ariaLabel, caption, badge, count = false }) {
  const [ref, on] = useAnimate({ replay: true });
  const max = Math.max(...bars.map((b) => b.value));
  return (
    <figure ref={ref} className={on ? 'chart chart-on' : 'chart'} data-look>
      <figcaption className="chart-title">{title}</figcaption>
      <div role="img" aria-label={ariaLabel} className="bars">
        {bars.map((b, i) => <Bar key={b.label} b={b} i={i} max={max} on={on} count={count} />)}
      </div>
      {badge && <p className="chart-badge" aria-hidden="true" style={{ '--d': `${bars.length * 0.6 + 0.5}s` }}>{badge}</p>}
      {caption && <p className="chart-caption">{caption}</p>}
    </figure>
  );
}
