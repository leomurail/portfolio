import { LegalActions } from "@/lib/actions/admin";
import { requireAdminOrRedirect } from "@/lib/security/session";
import { LegalPageForm } from "./legal-page-form";

export const dynamic = "force-dynamic";

export default async function AdminLegalPage() {
  await requireAdminOrRedirect();
  const pages = await LegalActions.getAll();

  const mentions = pages.find((p) => p.slug === "mentions-legales");
  const privacy = pages.find((p) => p.slug === "politique-de-confidentialite");

  return (
    <div className="flex flex-col gap-8">
      <h1 className="text-2xl font-bold tracking-tight text-foreground">
        Pages légales
      </h1>
      <LegalPageForm
        slug="mentions-legales"
        defaultTitle="Mentions légales"
        initialTitle={mentions?.title}
        initialContent={mentions?.content}
        updatedAt={mentions?.updatedAt}
      />
      <LegalPageForm
        slug="politique-de-confidentialite"
        defaultTitle="Politique de confidentialité"
        initialTitle={privacy?.title}
        initialContent={privacy?.content}
        updatedAt={privacy?.updatedAt}
      />
    </div>
  );
}
