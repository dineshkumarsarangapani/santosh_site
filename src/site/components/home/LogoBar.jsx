import { site } from '../../../content/site';

export default function LogoBar() {
  return (
    <section className="logo-bar" aria-labelledby="logos-title">
      <div className="container logo-inner">
        <h2 id="logos-title" className="logo-label">Worked and studied at</h2>
        <ul className="logos">
          {site.logos.map((l) => (
            <li key={l.src}>
              <a href={l.href} title={`${l.alt}: see his ${l.href.startsWith('#study') ? 'studies' : 'work'} there`}>
                <img src={l.src} alt={l.alt} loading="lazy" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
