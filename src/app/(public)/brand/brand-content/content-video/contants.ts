export interface BrandShowcaseItem {
  index: string;
  name: string;
  sub: string;
  product: string;
  poster: string;
  videoUrl: string;
  desc: string;
}

export const BRAND_SHOWCASE_ITEMS: BrandShowcaseItem[] = [
  {
    index: "01",
    name: "Tee-shirt Oversize Vert",
    sub: "CLIVER — Collection 01",
    product: "/img/pages/brand/products/cliver-tee-green.webp",
    poster: "/img/pages/brand/brand-content-part-bg.webp",
    videoUrl: "https://www.youtube.com/embed/sVH37zZR8j8",
    desc: "Direction artistique, tournage et montage vertical pour le lancement de la première collection CLIVER.",
  },
  {
    index: "02",
    name: "Sweatshirt Blanc",
    sub: "CLIVER — Shooting Studio",
    product: "/img/pages/brand/products/cliver-sweatshirt-white.webp",
    poster: "/img/pages/brand/cliver-img-posing-tee-shirt-black.webp",
    videoUrl: "https://www.youtube.com/embed/EPttaijosF0",
    desc: "Captation studio et rythme dynamique mettant en avant les coupes et broderies du sweatshirt blanc.",
  },
  {
    index: "03",
    name: "Hoodie Gris",
    sub: "CLIVER — Lookbook",
    product: "/img/pages/brand/products/cliver-hoodie-grey.webp",
    poster: "/img/pages/brand/background-last-cta-cliver-brand.webp",
    videoUrl: "https://www.youtube.com/embed/oD46i8WfHAQ",
    desc: "Mise en scène lookbook de la pièce phare de la collection avec un travail soigné sur la lumière et l'ambiance.",
  },
];
