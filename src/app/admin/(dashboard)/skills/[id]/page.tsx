import { notFound } from "next/navigation";
import { SkillActions } from "@/lib/actions/admin";
import { requireAdminOrRedirect } from "@/lib/security/session";
import { SkillCategoryForm } from "../skill-category-form";
import { SkillToolsManager } from "../skill-tools-manager";

export const dynamic = "force-dynamic";

export default async function EditSkillCategoryPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireAdminOrRedirect();
  const resolvedParams = await params;
  const id = Number(resolvedParams.id);
  if (!Number.isInteger(id) || id <= 0) return notFound();

  const skillCategory = await SkillActions.getById(id);
  if (!skillCategory) return notFound();

  return (
    <div className="flex flex-col gap-8">
      <h1 className="text-2xl font-bold tracking-tight text-foreground">
        Modifier le pôle : {skillCategory.title}
      </h1>
      <SkillCategoryForm skillCategory={skillCategory} />
      <SkillToolsManager
        skillCategoryId={skillCategory.id}
        tools={skillCategory.tools}
      />
    </div>
  );
}
