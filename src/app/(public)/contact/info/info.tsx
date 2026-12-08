import Image from "next/image";
import { fonts } from "@/lib/fonts";
import { sanitizeUrl } from "@/lib/security/validation";
import { DynamicIcon } from "@/ui/components/icons/dynamic-icon";

import "./info.css";

export interface ContactInfoSettings {
  intro: string;
  email: string;
  city: string;
  region: string;
  responseDelay: string;
}

export interface ContactSocialLink {
  id: number;
  label: string;
  url: string;
  icon: string;
}

interface InfoProps {
  settings?: ContactInfoSettings | null;
  socialLinks?: ContactSocialLink[];
}

export default function Info({ settings, socialLinks = [] }: InfoProps) {
  const intro =
    settings?.intro ??
    "À la recherche d'une alternance DevOps pour mon MSc Cloud & Cybersécurité à Epitech. Recruteur, CTO ou équipe technique : échangeons sur vos enjeux d'infrastructure, d'architecture ou de produit.";
  const email = settings?.email ?? "contact@leomurail.fr";
  const city = settings?.city?.trim() ?? "";
  const region = settings?.region?.trim() ?? "";
  const responseDelay = settings?.responseDelay ?? "Sous 24 à 48h ouvrées";

  return (
    <aside className="contact-directory">
      <div>
        <p className="contact-intro">{intro}</p>

        <div className="contact-rows">
          <div className="contact-row">
            <span className="contact-row-label">Email</span>
            <a className="contact-direct-link" href={`mailto:${email}`}>
              <span>{email}</span>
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

          {(city || region) && (
            <div className="contact-row">
              <span className="contact-row-label">Basé à</span>
              <div className="contact-location">
                {city && (
                  <p className={`contact-city ${fonts.imperial.className}`}>
                    {city}
                  </p>
                )}
                {region && <span className="contact-region">{region}</span>}
              </div>
            </div>
          )}

          {socialLinks.length > 0 && (
            <div className="contact-row">
              <span className="contact-row-label">Réseaux</span>
              <div className="contact-social-icons">
                {socialLinks.map((link) => (
                  <a
                    key={link.id}
                    className="contact-social-icon-btn"
                    href={sanitizeUrl(link.url)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={link.label}
                    title={link.label}
                  >
                    <DynamicIcon value={link.icon} size={20} />
                  </a>
                ))}
              </div>
            </div>
          )}

          <div className="contact-row">
            <span className="contact-row-label">Réponse</span>
            <span className="contact-delay">{responseDelay}</span>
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
