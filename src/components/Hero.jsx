export default function Hero() {
  return (
    <section className="hero section-pad" id="accueil">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-dot" />FORMATION WEB · 2026–2027</p>
          <h1>Une semaine.<br />Un sprint. <span>Un projet.</span></h1>
          <p className="hero-description">
            Apprends en construisant. Chaque semaine, un nouveau défi,
            une réalisation à partager et une compétence concrète à maîtriser.
          </p>
          <div className="hero-actions">
            <a className="button button-dark" href="#programme">Découvrir le programme <span aria-hidden="true">↗</span></a>
            <a className="button button-outline" href="#projet">Voir le projet React</a>
          </div>
          <p className="hero-note"><span className="status-dot" /> Prochain sprint : React Fundamentals · 21 décembre 2026</p>
        </div>

        <aside className="stats-card" aria-label="Le programme en chiffres">
          <div className="stats-heading">
            <span>LE PROGRAMME EN CHIFFRES</span>
            <span className="live-pill">EN COURS</span>
          </div>
          <div className="stats-grid">
            <div className="stat"><strong>7</strong><span>sprints</span></div>
            <div className="stat"><strong>5</strong><span>jours / sprint</span></div>
            <div className="stat"><strong>2</strong><span>groupes</span></div>
          </div>
          <div className="stats-foot"><span>Projet du sprint 02</span><span>Landing page React</span></div>
        </aside>
      </div>
    </section>
  );
}