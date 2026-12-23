export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-wrap">
        <a className="brand footer-brand" href="#accueil">
          <span className="brand-mark">N.</span>
          <span className="brand-copy"><strong>NAJM</strong><small>Sprint Hub</small></span>
        </a>
        <p>© {year} NAJM — Formation web G1 &amp; G2</p>
        <nav aria-label="Liens de pied de page">
          <a href="#programme">Programme</a>
          <a href="#projet">Projet</a>
          <a href="#contact">Contact</a>
        </nav>
      </div>
    </footer>
  );
}