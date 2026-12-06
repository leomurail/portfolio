import { requireAdminOrRedirect } from "@/lib/security/session";
import { TagForm } from "../tag-form";

export const dynamic = "force-dynamic";

export default async function NewTagPage() {
  await requireAdminOrRedirect();

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-bold tracking-tight text-foreground">
        Nouveau tag
      </h1>
      <TagForm />
    </div>
  );
}
