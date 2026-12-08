//npm
import { Suspense } from "react";

//db
import { JourneyRepository } from "@/repositories/journey.repository";
import { WorkProcessRepository } from "@/repositories/work-process.repository";
import { BrandRepository } from "@/repositories/brand.repository";

//components
import HeroPart from "./home/hero-part/heroPart";
import SentencePart from "./home/sentence-part/sentencePart";
import LastProjectPart from "./home/last-project-part/lastProjectPart";
import ProjectPart from "./home/project-part/projectPart";
import JourneyPart from "@/ui/templates/journey-part/journeyPart";
import BrandPart from "@/ui/templates/brand-part/brandPart";
import WorkProcessPart from "./home/work-process-part/workProcessPart";

export const dynamic = "force-dynamic";

export default async function Page() {
  const [journeySteps, processSteps, featuredProducts] =
    await Promise.all([
      JourneyRepository.getAll(),
      WorkProcessRepository.getAll(),
      BrandRepository.getFeaturedProducts(),
    ]);

  return (
    <div id="home-page">
      <HeroPart />
      <SentencePart />
      <Suspense fallback={null}>
        <LastProjectPart />
      </Suspense>
      <JourneyPart steps={journeySteps} />
      <BrandPart featuredProducts={featuredProducts} />
      <WorkProcessPart steps={processSteps} />
      <Suspense fallback={null}>
        <ProjectPart />
      </Suspense>
    </div>
  );
}
