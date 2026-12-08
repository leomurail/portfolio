//components
import PartnerVideo from "./partner-video/partnerVideo";
import ContentVideo, {
  type BrandShowcaseProduct,
} from "./content-video/contentVideo";
import { BRAND_IDENTITY } from "@/lib/constants/brand";

//fonts
import { fonts } from "@/lib/fonts";

//styles
import "./brandContent.css";

interface BrandContentProps {
  products: BrandShowcaseProduct[];
}

export default function BrandContent({ products }: BrandContentProps) {
  return (
    <section id="brand-content" className="no-max-width">
      <div className="top">
        <div className="container">
          <div className="content">
            <h2>
              La création de{" "}
              <span className={fonts.imperial.className}>contenu</span>
            </h2>
          </div>
        </div>
      </div>
      <div className="center">
        <PartnerVideo />
      </div>

      <ContentVideo
        products={products}
        instagramUrl={BRAND_IDENTITY.instagramUrl}
      />
    </section>
  );
}
