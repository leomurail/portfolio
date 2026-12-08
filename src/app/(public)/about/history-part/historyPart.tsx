import Image from "next/image";

import "./historyPart.css";

export default function HistoryPart() {
  return (
    <section id="history" className="no-max-width">
      <div className="container container-history">
        <div className="image-wrapper">
          <Image
            src="/img/pages/about/leo-murail-qui-parle.webp"
            alt="Léo Murail parlant face caméra"
            fill
            sizes="(max-width: 1024px) 100vw, 42vw"
            className="history-img"
          />
        </div>
        <div className="content-box">
          <span className="history-kicker">2022 · Le déclic</span>
          <h3>Enchanté, je m&apos;appelle Léo Murail.</h3>
          <p>
            Mon aventure a commencé en première, en 2022, lorsque j&apos;ai voulu
            créer une application pour composer des tenues. L’application aurait
            dû s’appeler messo, un mélange entre mood et dress. Voici le tout
            premier logo que j’ai réalisé :
          </p>
          <div className="logos-container">
            <figure className="messo-figure">
              <div className="logo-item logo-item--cover">
                <Image
                  src="/img/pages/about/messo-logo-rules.webp"
                  alt="Premier logo de Léo Murail fait sur Figma avec les règles"
                  fill
                  sizes="(max-width: 1024px) 45vw, 220px"
                  className="logo-img-rules"
                />
              </div>
              <figcaption className="messo-caption">Grille Figma</figcaption>
            </figure>
            <figure className="messo-figure">
              <div className="logo-item logo-item--contain">
                <Image
                  src="/img/pages/about/messo-logo.webp"
                  alt="Premier logo de Léo Murail fait sur Figma"
                  fill
                  sizes="(max-width: 1024px) 45vw, 220px"
                  className="logo-img-contain"
                />
              </div>
              <figcaption className="messo-caption">
                Logo final · messo
              </figcaption>
            </figure>
          </div>
          <p>
            Ce premier déclic m&apos;a poussé à apprendre les bases du code en
            autodidacte, avant de rejoindre My Digital School. Au fil de mes
            trois années d&apos;études et de mes expériences en entreprise en
            tant que développeur frontend puis fullstack, ma pratique a évolué de
            l&apos;intégration vers une posture de Builder : concevoir des
            architectures propres, intégrer les bonnes pratiques sécurité et
            automatiser les déploiements, avec aujourd&apos;hui l&apos;objectif
            de transitionner vers le DevOps et la cybersécurité.
          </p>
        </div>
      </div>
    </section>
  );
}
