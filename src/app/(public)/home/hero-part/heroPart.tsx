//lib
import { fonts } from "@/lib/fonts";

//components
import Btn from "@/ui/components/btns/btn";

//styles
import "./heroPart.css";

export default function heroPart() {
  return (
    <div className="hero-part-wrapper">
      <section id="hero-part" className="no-max-width">
        <div className="hero-content container">
          <div className="title-group">
            <h1 className={`${fonts.imperial.className} name`}>Léo</h1>
            <h2 className="portfolio-text">PORTFOLIO</h2>
          </div>
          <p className="text">
            Développeur Fullstack &amp; Concepteur d&apos;Applications (CDA RNCP 6) — En
            transition vers le DevOps &amp; la Cybersécurité. Issu
            d&apos;expériences en développement frontend et fullstack, je
            m&apos;oriente vers la conception logicielle, l&apos;automatisation
            et les bonnes pratiques sécurité. À la recherche d&apos;une alternance
            DevOps pour mon MSc Cloud &amp; Cybersécurité à Epitech.
          </p>
          <div className="buttons">
            <Btn color="dark-grey" path="/about">
              Mon parcours
            </Btn>
            <Btn color="dark-grey" path="/brand">
              Ma marque
            </Btn>
            <Btn color="dark-grey" path="/projects">
              Mes projets
            </Btn>
          </div>
        </div>
      </section>
    </div>
  );
}
