import Btn from "@/ui/components/btns/btn";
import Icon from "@/ui/components/illu/icon";
import Iframe from "@/ui/components/iframe/iframe";
import { BRAND_IDENTITY, BRAND_PARTNERSHIP } from "@/lib/constants/brand";
import { sanitizeUrl } from "@/lib/security/validation";

import "./partnerVideo.css";

export default function PartnerVideo() {
  return (
    <div className="partner-video">
      <div className="container">
        <div className="partner-video-container">
          <div className="left">
            <h3 className="title">
              Vidéo en partenariat
              <br />
              avec <span>{BRAND_PARTNERSHIP.handle}</span>
            </h3>
            <p className="partner-desc">{BRAND_PARTNERSHIP.desc}</p>
            <div className="partner-footer">
              <div className="partner-credit">
                <span className="partner-credit-label">Réalisation</span>
                <span className="partner-credit-name">
                  {BRAND_PARTNERSHIP.credit}
                </span>
              </div>
              <Btn path={sanitizeUrl(BRAND_IDENTITY.instagramUrl)} color="blue">
                Voir le compte
                <Icon picked="instagram" />
              </Btn>
            </div>
          </div>
          <div className="partner-reel-frame">
            <Iframe
              src={sanitizeUrl(BRAND_PARTNERSHIP.embedUrl)}
              height={515}
              width={290}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
