import ContentImgDiv from "@/ui/templates/content-img-div/contentImgDiv";
import { contentAboutBrand } from "./constants";
import { fonts } from "@/lib/fonts";

import "./aboutBrand.css";

export default function AboutBrand() {
  return (
    <section id="about-brand" className="no-max-width">
      <div className="container">
        <div className="about-brand-header">
          <h2>
            À propos de <span className={fonts.imperial.className}>Cliver</span>
          </h2>
        </div>
      </div>
      <ContentImgDiv data={contentAboutBrand} />
    </section>
  );
}
