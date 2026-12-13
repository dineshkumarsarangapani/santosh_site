import { useEffect, useState } from 'react';
import { usePrefersReducedMotion } from '../../lib/motion';

const CODE = [
  'import numpy as np',
  'import pandas as pd',
  '',
  '# PMI claims: frequency x severity',
  'freq = 0.18            # claims per member',
  'sev = np.random.lognormal(7.6, 0.9, 50_000)',
  'risk_premium = freq * sev.mean()',
  'office = risk_premium / (1 - 0.25)',
  'print(f"Office premium: £{office:,.0f}")',
];

const ROWS = [
  ['Band', 'Members', 'Claims', 'Freq', 'Avg £'],
  ['18-29', '4,210', '612', '0.145', '1,480'],
  ['30-39', '5,980', '1,003', '0.168', '1,720'],
  ['40-49', '6,450', '1,255', '0.195', '2,050'],
  ['50-59', '5,120', '1,154', '0.225', '2,610'],
  ['60-69', '3,040', '802', '0.264', '3,290'],
  ['Total', '24,800', '4,826', '0.195', '2,180'],
];

// Lognormal-shaped histogram (right-skewed claim costs), fixed so the scene is identical every time.
const BINS = 16;
const pdf = (x) => Math.exp(-((Math.log(x) - 0.55) ** 2) / (2 * 0.5 ** 2)) / x;
const xs = Array.from({ length: BINS }, (_, i) => 0.25 + i * 0.32);
const raw = xs.map(pdf);
const peak = Math.max(...raw);
const jitter = [1.04, .96, 1.03, .98, 1.02, .97, 1.05, .95, 1.02, .98, 1.04, .96, 1, 1.03, .97, 1];
const heights = raw.map((v, i) => (v / peak) * 150 * jitter[i]);
const curve = xs.map((x, i) => `${i ? 'L' : 'M'}${20 + i * 22 + 10},${190 - (pdf(x) / peak) * 150}`).join(' ');

export default function HeroScene() {
  const reduced = usePrefersReducedMotion();
  const total = CODE.join('\n').length;
  const [chars, setChars] = useState(total);

  useEffect(() => {
    const wide = window.matchMedia?.('(min-width: 761px)').matches;
    if (reduced || !wide) return undefined;
    let n = 0;
    let hold = 0;
    setChars(0);
    const id = setInterval(() => {
      if (document.hidden) return;
      if (n < total) { n += 2; setChars(n); return; }
      hold += 1;
      if (hold > 60) { n = 0; hold = 0; setChars(0); }
    }, 45);
    return () => clearInterval(id);
  }, [reduced, total]);

  const typed = CODE.join('\n').slice(0, chars);

  return (
    <div className={reduced ? 'scene scene-still' : 'scene'} aria-hidden="true">
      <div className="scene-panel scene-sheet">
        <div className="panel-bar"><span /><span /><span /> claims_experience.xlsx</div>
        <table>
          <tbody>
            {ROWS.map((r, i) => (
              <tr key={r[0]} style={{ '--i': i }} className={i === 0 ? 'head' : ''}>
                {r.map((c, j) => <td key={j}>{c}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="scene-panel scene-code">
        <div className="panel-bar"><span /><span /><span /> pricing_model.py</div>
        <pre>{typed}<span className="caret" /></pre>
      </div>
      <div className="scene-panel scene-dist">
        <div className="panel-bar"><span /><span /><span /> Claim cost distribution</div>
        <svg viewBox="0 0 400 210">
          <line x1="20" y1="190" x2="380" y2="190" className="axis" />
          {heights.map((h, i) => (
            <rect key={i} className="hist-bar" x={20 + i * 22 + 2} y={190 - h} width="18" height={h} style={{ '--i': i }} />
          ))}
          <path d={curve} className="dist-curve" />
        </svg>
      </div>
    </div>
  );
}
