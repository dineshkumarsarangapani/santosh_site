import { site } from '../../../content/site';

export default function LogoBar() {
  return (
    <section className="logo-bar" aria-labelledby="logos-title">
      <div className="container logo-inner">
        <h2 id="logos-title" className="logo-label">Worked and studied at</h2>
        <ul className="logos">
          {site.logos.map((l) => <li key={l.src}><img src={l.src} alt={l.alt} loading="lazy" /></li>)}
        </ul>
      </div>
    </section>
  );
}
