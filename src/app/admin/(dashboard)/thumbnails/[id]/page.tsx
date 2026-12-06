import { ThumbnailActions } from "@/lib/actions/admin";
import { requireAdminOrRedirect } from "@/lib/security/session";
import { ThumbnailForm } from "../thumbnail-form";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

export default async function EditThumbnailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireAdminOrRedirect();
  const resolvedParams = await params;
  const id = Number(resolvedParams.id);
  if (!Number.isInteger(id) || id <= 0) return notFound();

  const thumbnail = await ThumbnailActions.getById(id);
  if (!thumbnail) return notFound();

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-bold tracking-tight text-foreground">
        Modifier la miniature
      </h1>
      <ThumbnailForm thumbnail={thumbnail} />
    </div>
  );
}
