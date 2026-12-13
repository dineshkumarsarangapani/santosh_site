import useAnimate from './useAnimate';
import useTween from './useTween';

// Before and after columns for a percentage cut. "Before" is the old level
// (100%); "After" shrinks to 100 - percent, and the part taken away is drawn
// as a dashed box with a down arrow, so a fall reads as a fall.
export default function Reduction({ title, percent, ariaLabel, caption, tone = 'red' }) {
  const [ref, on] = useAnimate({ replay: true });
  const shown = useTween(`−${percent}%`, on, { delay: 200, duration: 1300 });
  const top = 30;
  const base = 122;
  const full = base - top;
  const cut = (full * percent) / 100;
  return (
    <figure ref={ref} className={on ? 'chart chart-on' : 'chart'} data-look>
      <figcaption className="chart-title">{title}</figcaption>
      <svg role="img" aria-label={ariaLabel} viewBox="0 0 200 142" className={`reduction ${tone}`}>
        <rect x="28" y={top} width="56" height={full} rx="6" className="red-before" />
        <rect x="116" y={top} width="56" height={cut} rx="6" className="red-cut" />
        <rect x="116" y={top} width="56" height={full} rx="6" className="red-after"
          style={{ '--s': on ? 1 - percent / 100 : 1 }} />
        <text x="144" y={top - 9} textAnchor="middle" className="red-num">{shown}</text>
        {cut >= 22 && (
          <path d={`M144 ${top + 6}v${cut - 14}m-6 -6l6 6 6-6`} className="red-arrow" />
        )}
        <line x1="20" y1={base} x2="180" y2={base} className="red-axis" />
        <text x="56" y="139" textAnchor="middle" className="red-label">Before</text>
        <text x="144" y="139" textAnchor="middle" className="red-label">After</text>
      </svg>
      {caption && <p className="chart-caption">{caption}</p>}
    </figure>
  );
}
