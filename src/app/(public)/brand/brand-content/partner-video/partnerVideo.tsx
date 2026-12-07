import Btn from "@/ui/components/btns/btn";
import Icon from "@/ui/components/illu/icon";
import Iframe from "@/ui/components/iframe/iframe";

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
              avec <span>@RIZZOTO</span>
            </h3>
            <p className="partner-desc">
              Collaboration créative autour du sweatshirt blanc CLIVER : mise en
              scène urbaine, direction photo et format vertical pensé pour
              Instagram Reels.
            </p>
            <div className="partner-footer">
              <div className="partner-credit">
                <span className="partner-credit-label">Réalisation</span>
                <span className="partner-credit-name">
                  ©made by @etienne.mck
                </span>
              </div>
              <Btn path="https://instagram.com/cliverproject" color="blue">
                Voir le compte
                <Icon picked="instagram" />
              </Btn>
            </div>
          </div>
          <div className="partner-reel-frame">
            <Iframe
              src="https://www.instagram.com/reel/C79e3oXM0--/embed"
              height={515}
              width={290}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
