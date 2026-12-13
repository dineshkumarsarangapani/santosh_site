import { site } from '../../../content/site';
import Section from './Section';
import BarChart from '../visuals/BarChart';
import Reduction from '../visuals/Reduction';
import ProgressRing from '../visuals/ProgressRing';

export default function Impact() {
  const { fraud, turnaround, disputes, severity, ifoa } = site.impact;
  return (
    <Section id="impact" kicker="Results" title="Track record">
      <div className="impact-grid">
        <ProgressRing done={ifoa.done} total={ifoa.total} title="Actuarial exams" caption="CM2 and CB3 in April 2027" />
        <BarChart
          title="Fraud savings"
          ariaLabel={`Fraud savings: ${fraud.map((f) => `£${f.value}M in ${f.label}`).join(', ')}`}
          bars={fraud.map((f, i) => ({ label: f.label, value: f.value, display: `£${f.value}M`, tone: i ? 'gold' : 'red' }))}
          count
          badge={`${Math.round(fraud[1].value / fraud[0].value)}× in one year`}
          caption="28% fewer fraudulent claims than the year before · Cholamandalam MS, with BCG"
        />
        <BarChart
          title="Claim decision time"
          ariaLabel={`Claim decision time: ${turnaround.before} before, ${turnaround.after} after`}
          bars={[
            { label: 'Before', value: 100, display: turnaround.before, tone: 'red' },
            { label: 'After', value: 2, display: turnaround.after, tone: 'gold', from: 100 },
          ]}
          badge="Hours → milliseconds"
          caption="16% of claims approved automatically · Star Health, with Vitraya"
        />
        <Reduction
          title="Payment disputes"
          percent={disputes}
          ariaLabel={`Payment disputes down ${disputes}%`}
          caption="Fewer payment disputes after provider pricing"
        />
        <Reduction
          tone="gold"
          title="Claim severity"
          percent={severity}
          ariaLabel={`Claim severity down at least ${severity}%`}
          caption="At least 14% lower average claim cost"
        />
      </div>
    </Section>
  );
}
