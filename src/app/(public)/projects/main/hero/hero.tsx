import "./hero.css";

export default function Hero() {
  return (
    <section
      className="hero-projects-section no-max-width"
      style={{ backgroundImage: "url('/img/backgrounds/hero-bg-2.png')" }}
    >
      <div className="container">
        <div className="hero-content-box">
          <div className="hero-titles">
            <p className="hero-subtitle">Mes projets</p>
            <h1 className="hero-main-title">Professionnels</h1>
          </div>
          <p className="hero-description">
            Découvrez une sélection de mes travaux réalisés dans le cadre
            professionnel, alliant expertise technique et vision créative.
          </p>
        </div>
      </div>
    </section>
  );
}
