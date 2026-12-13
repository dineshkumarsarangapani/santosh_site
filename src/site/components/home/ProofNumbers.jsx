import { site } from '../../../content/site';

export default function ProofNumbers() {
  return (
    <section id="proof" className="proof" aria-labelledby="proof-title">
      <div className="container">
        <h2 id="proof-title" className="sr-only">Results in numbers</h2>
        <ul className="proof-list">
          {site.proof.map((p) => (
            <li key={p.value}>
              <span className="proof-value">{p.value}</span>
              <span className="proof-label">{p.label}</span>
              <span className="proof-detail">{p.detail}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
