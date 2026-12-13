import Reveal from '../visuals/Reveal';

export default function Section({ id, kicker, title, children, className = '' }) {
  return (
    <section id={id} className={`section ${className}`.trim()} aria-labelledby={`${id}-title`}>
      <div className="container">
        <Reveal>
          <header className="section-head">
            {kicker && <p className="kicker">{kicker}</p>}
            <h2 id={`${id}-title`}>{title}</h2>
          </header>
          {children}
        </Reveal>
      </div>
    </section>
  );
}
