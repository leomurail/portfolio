import { LegalRepository } from "@/repositories/legal.repository";
import LegalPageView from "@/ui/templates/legal/legalPageView";

export const dynamic = "force-dynamic";

export default async function PolitiqueConfidentialitePage() {
  const page = await LegalRepository.getBySlug(
    "politique-de-confidentialite",
  );

  return (
    <LegalPageView
      title={page?.title ?? "Politique de confidentialité"}
      content={
        page?.content ??
        "## Données personnelles\nLes informations transmises via le formulaire de contact sont utilisées uniquement pour répondre à vos demandes."
      }
      updatedAt={page?.updatedAt}
    />
  );
}
