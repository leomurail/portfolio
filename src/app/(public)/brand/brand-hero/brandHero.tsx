import { BRAND_IDENTITY } from "@/lib/constants/brand";

//styles
import "./brandHero.css";

export default function BrandHero() {
  return (
    <section id="brand-hero" className="no-max-width">
      <div className="container">
        <div className="content-hero">
          <div className="titles">
            <h2 className="title-small">Ma marque</h2>
            <h1 className="title-large">{BRAND_IDENTITY.name}</h1>
          </div>
          <p className="description">{BRAND_IDENTITY.description}</p>
        </div>
      </div>
    </section>
  );
}
