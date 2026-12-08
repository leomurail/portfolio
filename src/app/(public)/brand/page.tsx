//db
import { BrandRepository } from "@/repositories/brand.repository";

//components
import BrandHero from "./brand-hero/brandHero";
import BrandPart from "@/ui/templates/brand-part/brandPart";
import BrandContent from "./brand-content/brandContent";
import AboutBrand from "./about-brand/aboutBrand";

//styles
import "./brand.css";

export const dynamic = "force-dynamic";

export default async function Page() {
  const products = await BrandRepository.getProducts();
  const featuredProducts = products.filter((p) => p.isFeatured).slice(0, 2);

  return (
    <section id="brand" className="no-max-width">
      <BrandHero />
      <BrandPart featuredProducts={featuredProducts} />
      <BrandContent products={products} />
      <AboutBrand />
    </section>
  );
}
