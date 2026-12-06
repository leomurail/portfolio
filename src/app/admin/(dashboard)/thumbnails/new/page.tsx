import { requireAdminOrRedirect } from "@/lib/security/session";
import { ThumbnailForm } from "../thumbnail-form";

export const dynamic = "force-dynamic";

export default async function NewThumbnailPage() {
  await requireAdminOrRedirect();

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-bold tracking-tight text-foreground">
        Nouvelle miniature
      </h1>
      <ThumbnailForm />
    </div>
  );
}
