import {
  ProjectActions,
  CategoryActions,
  TagActions,
  ThumbnailActions,
} from "@/lib/actions/admin";
import { requireAdminOrRedirect } from "@/lib/security/session";
import { ProjectForm } from "../project-form";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

export default async function EditProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireAdminOrRedirect();
  const resolvedParams = await params;
  const id = Number(resolvedParams.id);
  if (!Number.isInteger(id) || id <= 0) return notFound();

  const project = await ProjectActions.getById(id);
  if (!project) return notFound();

  const categories = await CategoryActions.getAll();
  const thumbnails = await ThumbnailActions.getAll();
  const tags = await TagActions.getAll();

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-bold tracking-tight text-foreground">
        Modifier le projet
      </h1>
      <ProjectForm
        project={project}
        categories={categories}
        thumbnails={thumbnails}
        tags={tags}
      />
    </div>
  );
}
