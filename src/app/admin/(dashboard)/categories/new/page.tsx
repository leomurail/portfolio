import { requireAdminOrRedirect } from "@/lib/security/session";
import { CategoryForm } from "../category-form";

export const dynamic = "force-dynamic";

export default async function NewCategoryPage() {
  await requireAdminOrRedirect();

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-bold tracking-tight text-foreground">
        Nouvelle catégorie
      </h1>
      <CategoryForm />
    </div>
  );
}
