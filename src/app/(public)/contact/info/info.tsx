import Image from "next/image";
import { fonts } from "@/lib/fonts";

import "./info.css";

export default function Info() {
  return (
    <aside className="contact-directory">
      <div>
        <p className="contact-intro">
          Développement web sur mesure, direction artistique ou collaboration
          autour de CLIVER. Écrivez-moi avec votre contexte et vos objectifs.
        </p>

        <div className="contact-rows">
          <div className="contact-row">
            <span className="contact-row-label">Email</span>
            <a
              className="contact-direct-link"
              href="mailto:contact@leomurail.fr"
            >
              <span>contact@leomurail.fr</span>
              <span className="contact-direct-arrow" aria-hidden="true">
                <Image
                  src="/img/icons/white/arrow.svg"
                  alt=""
                  width={15}
                  height={15}
                />
              </span>
            </a>
          </div>

          <div className="contact-row">
            <span className="contact-row-label">Basé à</span>
            <div className="contact-location">
              <p className={`contact-city ${fonts.imperial.className}`}>Nantes</p>
              <span className="contact-region">
                Pays de la Loire · Remote France &amp; Europe
              </span>
            </div>
          </div>

          <div className="contact-row">
            <span className="contact-row-label">Réseaux</span>
            <div className="contact-social-icons">
              <a
                className="contact-social-icon-btn"
                href="https://instagram.com/leomurail"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram (@leomurail)"
                title="Instagram"
              >
                <Image
                  src="/img/icons/white/instagram.svg"
                  alt=""
                  width={20}
                  height={20}
                />
              </a>
              <a
                className="contact-social-icon-btn"
                href="https://www.linkedin.com/in/l%C3%A9o-murail-8aa072297/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn (Léo Murail)"
                title="LinkedIn"
              >
                <Image
                  src="/img/icons/white/linkedin.svg"
                  alt=""
                  width={20}
                  height={20}
                />
              </a>
            </div>
          </div>

          <div className="contact-row">
            <span className="contact-row-label">Réponse</span>
            <span className="contact-delay">Sous 24 à 48h ouvrées</span>
          </div>
        </div>
      </div>

      <div className="contact-logo-foot">
        <Image
          src="/img/main-logo.svg"
          alt="Logo Léo Murail"
          width={72}
          height={44}
        />
      </div>
    </aside>
  );
}
