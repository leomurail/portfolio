import ContentImgDiv from "@/ui/templates/content-img-div/contentImgDiv";
import { BRAND_IDENTITY, BRAND_STORY } from "@/lib/constants/brand";
import { sanitizeThumbnailPath } from "@/lib/security/validation";
import { fonts } from "@/lib/fonts";

import "./aboutBrand.css";

export default function AboutBrand() {
  const data = BRAND_STORY.map((item) => ({
    ...item,
    img: sanitizeThumbnailPath(
      item.img,
      "/img/pages/brand/about/about-cliver-brand-first-img.webp",
    ),
  }));

  return (
    <section id="about-brand" className="no-max-width">
      <div className="container">
        <div className="about-brand-header">
          <h2>
            À propos de{" "}
            <span className={fonts.imperial.className}>
              {BRAND_IDENTITY.name}
            </span>
          </h2>
        </div>
      </div>
      <ContentImgDiv data={data} />
    </section>
  );
}
