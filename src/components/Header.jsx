export default function Header() {
  return (
    <header className="site-header">
      <div className="container nav-wrap">
        <a className="brand" href="#accueil" aria-label="NAJM Sprint Hub, accueil">
          <span className="brand-mark">N.</span>
          <span className="brand-copy">
            <strong>NAJM</strong>
            <small>Sprint Hub</small>
          </span>
        </a>

        <nav className="desktop-nav" aria-label="Navigation principale">
          <a href="#programme">Programme</a>
          <a href="#projet">Projet</a>
          <a href="#contact">Contact</a>
        </nav>

        <a className="button button-dark nav-join" href="mailto:contact@najm-digital.ma">
          Rejoindre <span aria-hidden="true">↗</span>
        </a>
      </div>
    </header>
  );
}