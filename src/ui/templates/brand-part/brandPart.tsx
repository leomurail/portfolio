//components
import Btn from "@/ui/components/btns/btn";
import Icon from "@/ui/components/illu/icon";
import { BRAND_IDENTITY } from "@/lib/constants/brand";
import { sanitizeThumbnailPath, sanitizeUrl } from "@/lib/security/validation";

//fonts
import { fonts } from "@/lib/fonts";

//styles
import "./brandPart.css";

const imgBackgroundWelcomeCliverWebsite = "/img/brand/cliver-bg.png";
const imgBackgroundWelcomeCliverWebsite1 = "/img/brand/cliver-bg-alt.png";
const imgWhitePlanDeTravail14X1 = "/img/brand/cliver-logo.png";
const imgSelfEvolutionBegins = "/img/brand/self-evolution-begins.svg";
const imgCliver1 = "/img/brand/cliver-model.png";
const defaultProduct1 = "/img/brand/cliver-product-1.png";
const defaultProduct2 = "/img/brand/cliver-product-2.png";

export interface BrandPartProduct {
  id: number;
  name: string;
  productImg: string;
}

interface BrandPartProps {
  featuredProducts?: BrandPartProduct[];
}

export default function BrandPart({
  featuredProducts = [],
}: BrandPartProps) {
  const websiteUrl = sanitizeUrl(BRAND_IDENTITY.websiteUrl, "https://cliver.fr");
  const instagramUrl = sanitizeUrl(
    BRAND_IDENTITY.instagramUrl,
    "https://instagram.com/cliverproject",
  );
  const collectionLabel = BRAND_IDENTITY.collectionLabel;
  const tagline = BRAND_IDENTITY.tagline;
  const brandName = BRAND_IDENTITY.name;

  const product1Img = featuredProducts[0]?.productImg
    ? sanitizeThumbnailPath(featuredProducts[0].productImg, defaultProduct1)
    : defaultProduct1;
  const product1Alt = featuredProducts[0]?.name || "Product 1";

  const product2Img = featuredProducts[1]?.productImg
    ? sanitizeThumbnailPath(featuredProducts[1].productImg, defaultProduct2)
    : defaultProduct2;
  const product2Alt = featuredProducts[1]?.name || "Product 2";

  const websiteHost = websiteUrl.replace(/^https?:\/\//, "").replace(/\/$/, "");

  return (
    <section id="brand-part" className="no-max-width">
      <div className="container">
        <h2>Ma marque</h2>
        <div className="bento-grid">
          <div className="bento-item item-hero">
            <img
              src={imgBackgroundWelcomeCliverWebsite}
              alt="Background"
              className="bg-image"
            />
            <div className="logo-overlay">
              <img
                src={imgWhitePlanDeTravail14X1}
                alt={`${brandName} Logo`}
                className="main-logo"
              />
              <img
                src={imgSelfEvolutionBegins}
                alt={tagline}
                className="slogan"
              />
            </div>
          </div>
          <div className="bento-item item-model">
            <img
              src={imgBackgroundWelcomeCliverWebsite1}
              alt="Background"
              className="bg-image"
            />
            <img
              src={imgCliver1}
              alt={`${brandName} Posing`}
              className="model-image"
            />
          </div>
          <div className="bento-item item-collection">
            <img
              src={imgBackgroundWelcomeCliverWebsite}
              alt="Background"
              className="bg-image"
            />
            <div className="collection-content">
              <p className={fonts.imperial.className}>{collectionLabel}</p>
              <div className="product-display">
                <img src={product1Img} alt={product1Alt} />
                <img src={product2Img} alt={product2Alt} />
              </div>
            </div>
          </div>
        </div>
        <div className="brand-actions">
          <Btn path={websiteUrl} color="blue">
            {websiteHost}
          </Btn>
          <Btn path={instagramUrl} color="blue">
            <Icon picked="instagram" />
          </Btn>
        </div>
      </div>
    </section>
  );
}
