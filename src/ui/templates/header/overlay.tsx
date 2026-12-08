//components
import HeaderLink from "./headerLink/headerLink";
import Btn from "../../components/btns/btn";
import { DynamicIcon } from "@/ui/components/icons/dynamic-icon";

//styles
import "./overlay.css";

//lib
import { ComponentList } from "@/lib/render";
import { sanitizeUrl } from "@/lib/security/validation";

//assets
import { links } from "@/assets/var/compLists";
import { fonts } from "@/lib/fonts";

export interface OverlaySocialLink {
  id: number;
  label: string;
  url: string;
  icon: string;
}

interface HeaderOverlayProps {
  socialLinks?: OverlaySocialLink[];
}

export default function HeaderOverlay({
  socialLinks = [],
}: HeaderOverlayProps) {
  return (
    <section id="overlay" className="no-max-width display-none">
      <ComponentList array={links} Comp={HeaderLink} className="left" />

      <div className="right">
        <h2>
          JE ME <span className={fonts.imperial.className}>présente</span>
        </h2>
        <p>
          Enchanté, je me présente : Léo Murail, passionné par le digital et
          l&apos;entrepreneuriat. J’ai un objectif dans la vie : atteindre mes
          buts sur le long terme et apprendre toujours plus. Chaque projet est
          pour moi une opportunité de me dépasser et de concrétiser mes idées.
        </p>
        {socialLinks.length > 0 && (
          <div className="social-medias">
            {socialLinks.map((link) => (
              <Btn
                key={link.id}
                path={sanitizeUrl(link.url)}
                color="blue"
                aria-label={link.label}
              >
                <DynamicIcon value={link.icon} size={25} />
              </Btn>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
