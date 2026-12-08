import { LegalRepository } from "@/repositories/legal.repository";
import LegalPageView from "@/ui/templates/legal/legalPageView";

export const dynamic = "force-dynamic";

export default async function MentionsLegalesPage() {
  const page = await LegalRepository.getBySlug("mentions-legales");

  return (
    <LegalPageView
      title={page?.title ?? "Mentions légales"}
      content={
        page?.content ??
        "## Éditeur du site\nPortfolio édité par Léo Murail — contact@leomurail.fr"
      }
      updatedAt={page?.updatedAt}
    />
  );
}
