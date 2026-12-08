//db
import { JourneyRepository } from "@/repositories/journey.repository";
import { SkillRepository } from "@/repositories/skill.repository";
import { FaqRepository } from "@/repositories/faq.repository";

//components
import AboutHero from "./about-hero/aboutHero";
import HistoryPart from "./history-part/historyPart";
import SkillsPart from "./skills-part/skillsPart";
import TotemsPart from "./totems-part/totemsPart";
import JourneyPart from "@/ui/templates/journey-part/journeyPart";
import MorePart from "./more-part/morePart";

export const dynamic = "force-dynamic";

export default async function Page() {
  const [journeySteps, skills, faqItems] = await Promise.all([
    JourneyRepository.getAll(),
    SkillRepository.getAllWithTools(),
    FaqRepository.getAll(),
  ]);

  return (
    <section id="about" className="no-max-width">
      <AboutHero />
      <HistoryPart />
      <JourneyPart steps={journeySteps} />
      <SkillsPart skills={skills} />
      <TotemsPart />
      <MorePart questions={faqItems} />
    </section>
  );
}
