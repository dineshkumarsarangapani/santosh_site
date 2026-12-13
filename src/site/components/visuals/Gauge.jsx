import useAnimate from './useAnimate';

// Semicircle gauge showing a percentage reduction.
export default function Gauge({ title, percent, prefix = '−', ariaLabel, caption }) {
  const [ref, on] = useAnimate();
  const len = Math.PI * 80; // semicircle r=80
  return (
    <figure ref={ref} className={on ? 'chart chart-on' : 'chart'} data-look>
      <figcaption className="chart-title">{title}</figcaption>
      <svg role="img" aria-label={ariaLabel} viewBox="0 0 200 120" className="gauge">
        <path d="M20 100 A80 80 0 0 1 180 100" className="gauge-track" />
        <path
          d="M20 100 A80 80 0 0 1 180 100"
          className="gauge-fill"
          style={{ strokeDasharray: len, strokeDashoffset: on ? len * (1 - percent / 100) : len }}
        />
        <text x="100" y="92" textAnchor="middle" className="gauge-num">{prefix}{percent}%</text>
      </svg>
      {caption && <p className="chart-caption">{caption}</p>}
    </figure>
  );
}
