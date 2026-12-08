//styles
import "./aboutHero.css";

export default function AboutHero() {
  return (
    <section id="about-hero" className="no-max-width">
      <div className="desktop container-hero">
        <div className="content-hero">
          <div className="titles">
            <h2 className="title-small">À propos</h2>
            <h1 className="title-large">Mon parcours</h1>
          </div>
          <p className="description">
            Je m&apos;appelle Léo Murail, Concepteur Développeur d&apos;Applications
            (RNCP 6). De mes premiers prototypes à l&apos;architecture fullstack
            et ma transition vers le DevOps et la cybersécurité, voici mon
            parcours et ma façon de construire.
          </p>
        </div>
      </div>
    </section>
  );
}
