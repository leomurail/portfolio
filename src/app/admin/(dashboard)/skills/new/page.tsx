import { requireAdminOrRedirect } from "@/lib/security/session";
import { SkillCategoryForm } from "../skill-category-form";

export const dynamic = "force-dynamic";

export default async function NewSkillCategoryPage() {
  await requireAdminOrRedirect();

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-bold tracking-tight text-foreground">
        Nouveau pôle de compétences
      </h1>
      <SkillCategoryForm />
    </div>
  );
}
