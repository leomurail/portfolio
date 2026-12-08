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
            <p className="hero-subtitle">Portfolio</p>
            <h1 className="hero-main-title">Mes projets</h1>
          </div>
          <p className="hero-description">
            Sélection de réalisations concrètes en entreprise et en formation :
            conception logicielle, moteurs de rendu, conteneurisation Docker,
            pipelines CI/CD et sécurité applicative.
          </p>
        </div>
      </div>
    </section>
  );
}
