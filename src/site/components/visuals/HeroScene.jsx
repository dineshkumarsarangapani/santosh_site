import { useEffect, useState } from 'react';
import { usePrefersReducedMotion } from '../../lib/motion';

// A real PMI pricing workflow, the way an actuary would write it. The three
// panels agree with each other: the table's average cost (£2,249) is the mean
// of the fitted lognormal, and frequency x average cost = burning cost per row.
const CODE = [
  'import numpy as np',
  'import statsmodels.api as sm',
  'import statsmodels.formula.api as smf',
  '',
  '# PMI pricing: frequency x severity GLMs',
  'freq = smf.glm("claims ~ age_band + region",',
  '    data=exp_df, family=sm.families.Poisson(),',
  '    offset=np.log(exp_df.exposure)).fit()',
  'sev = smf.glm("avg_cost ~ age_band", data=clm_df,',
  '    family=sm.families.Gamma(sm.families.links.Log()),',
  '    var_weights=clm_df.claims).fit()',
  '',
  '# Blend with the book rate, then trend and load',
  'rp = freq.predict(new) * sev.predict(new)',
  'Z = np.minimum(1, np.sqrt(n / 1082))  # credibility',
  'rp = Z * rp + (1 - Z) * book_rate',
  'office = rp * 1.07**2 / (1 - 0.28)  # 7% trend, 2 yrs',
];

// Claims experience by age band. Exposure is in member-years; burning cost is
// cost per member-year; A/E is actual claims over the expected basis.
const ROWS = [
  ['Age', 'Exposure', 'Claims', 'Freq', 'Avg £', 'Burn £', 'A/E'],
  ['18-29', '4,210', '612', '0.145', '1,480', '215', '0.97'],
  ['30-39', '5,980', '1,003', '0.168', '1,720', '288', '1.02'],
  ['40-49', '6,450', '1,255', '0.195', '2,050', '399', '1.04'],
  ['50-59', '5,120', '1,154', '0.225', '2,610', '588', '0.99'],
  ['60-69', '3,040', '802', '0.264', '3,290', '868', '1.06'],
  ['Total', '24,800', '4,826', '0.195', '2,249', '438', '1.02'],
];

// Claim cost severity: Lognormal(mu 7.31, sigma 0.90), mean about £2.2k, a long
// right tail. Bars are £500 wide from £0 to £10k, fixed so the scene never changes.
const MU = 7.31;
const SIGMA = 0.9;
const MAX = 10000;
const X0 = 30;
const X1 = 385;
const BASE = 190;
const sx = (v) => X0 + (v / MAX) * (X1 - X0);
const pdf = (v) => Math.exp(-((Math.log(v) - MU) ** 2) / (2 * SIGMA ** 2)) / (v * SIGMA * Math.sqrt(2 * Math.PI));
const BINS = 20;
const W = MAX / BINS;
const mass = Array.from({ length: BINS }, (_, i) => {
  let m = 0;
  for (let k = 0; k < 10; k += 1) m += pdf(i * W + (k + 0.5) * (W / 10)) * (W / 10);
  return m / W;
});
const peak = Math.max(...mass, pdf(Math.exp(MU - SIGMA ** 2)));
const sy = (d) => BASE - (d / peak) * 145;
const jitter = [1, 1.03, .97, 1.04, .96, 1.02, .98, 1.05, .95, 1.03, .97, 1.04, .96, 1.02, .98, 1.03, .97, 1, 1.02, .98];
const curve = Array.from({ length: 80 }, (_, i) => {
  const v = 40 + (i / 79) * (MAX - 40);
  return `${i ? 'L' : 'M'}${sx(v).toFixed(1)},${sy(pdf(v)).toFixed(1)}`;
}).join(' ');
const MEAN = Math.exp(MU + SIGMA ** 2 / 2);
const P95 = Math.exp(MU + 1.645 * SIGMA);
const TICKS = [0, 2000, 4000, 6000, 8000, 10000];

export default function HeroScene() {
  const reduced = usePrefersReducedMotion();
  const total = CODE.join('\n').length;
  const [chars, setChars] = useState(total);

  useEffect(() => {
    const wide = window.matchMedia?.('(min-width: 761px)').matches;
    if (reduced || !wide) { setChars(total); return undefined; }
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
        <svg viewBox="0 0 400 230">
          <text x={X0} y="16" className="dist-title">Claim cost: Lognormal(7.31, 0.90)</text>
          <line x1={X0} y1={BASE} x2={X1} y2={BASE} className="axis" />
          {mass.map((d, i) => {
            const h = BASE - sy(d * jitter[i]);
            return <rect key={i} className="hist-bar" x={sx(i * W) + 1} y={BASE - h} width={sx(W) - X0 - 2} height={h} style={{ '--i': i }} />;
          })}
          <path d={curve} className="dist-curve" pathLength="700" />
          <line x1={sx(MEAN)} y1="34" x2={sx(MEAN)} y2={BASE} className="dist-mark" />
          <text x={sx(MEAN) + 5} y="44" className="dist-label">mean £{(MEAN / 1000).toFixed(1)}k</text>
          <line x1={sx(P95)} y1="70" x2={sx(P95)} y2={BASE} className="dist-mark" />
          <text x={sx(P95) + 5} y="80" className="dist-label">95th pct £{(P95 / 1000).toFixed(1)}k</text>
          {TICKS.map((t) => (
            <text key={t} x={sx(t)} y={BASE + 18} className="dist-tick">£{t / 1000}k</text>
          ))}
        </svg>
      </div>
    </div>
  );
}
