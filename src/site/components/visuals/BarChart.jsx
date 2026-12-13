import useAnimate from './useAnimate';

// Horizontal bars. bars: [{label, value, display, tone}]
export default function BarChart({ title, bars, ariaLabel, caption }) {
  const [ref, on] = useAnimate();
  const max = Math.max(...bars.map((b) => b.value));
  return (
    <figure ref={ref} className={on ? 'chart chart-on' : 'chart'} data-look>
      <figcaption className="chart-title">{title}</figcaption>
      <div role="img" aria-label={ariaLabel} className="bars">
        {bars.map((b) => (
          <div key={b.label} className="bar-row">
            <span className="bar-label">{b.label}</span>
            <span className="bar-track">
              <span className={`bar-fill ${b.tone || ''}`} style={{ '--w': `${Math.max(2, (b.value / max) * 100)}%` }} />
            </span>
            <span className="bar-value">{b.display}</span>
          </div>
        ))}
      </div>
      {caption && <p className="chart-caption">{caption}</p>}
    </figure>
  );
}
