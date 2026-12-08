import { ProjectActions } from "@/lib/actions/admin";
import { requireAdminOrRedirect } from "@/lib/security/session";
import { Button } from "@/ui/components/ui/button";
import Link from "next/link";
import { notFound } from "next/navigation";
import { sanitizeProjectHtml } from "@/lib/security/html-sanitizer";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/ui/components/ui/card";

export const dynamic = "force-dynamic";

export default async function ViewProjectPage({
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

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight text-foreground">
          Détails du projet
        </h1>
        <div className="flex gap-2">
          <Button variant="outline" asChild>
            <Link href="/admin/projects">Retour</Link>
          </Button>
          <Button asChild>
            <Link href={`/admin/projects/${id}`}>Modifier</Link>
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>{project.name}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Slug</p>
              <p className="text-foreground">{project.slug}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">URL</p>
              <p className="text-foreground">{project.url || "N/A"}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">
                Catégorie
              </p>
              <p className="text-foreground">ID: {project.category_id}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">
                Miniature
              </p>
              <p className="text-foreground">ID: {project.thumbnail_id}</p>
            </div>
          </div>
          <div>
            <p className="text-sm font-medium text-muted-foreground">
              Description courte (chapô)
            </p>
            <p className="text-foreground whitespace-pre-wrap">
              {project.desc || "N/A"}
            </p>
          </div>
          <div>
            <p className="text-sm font-medium text-muted-foreground mb-2">
              Description longue (article)
            </p>
            {project.content ? (
              <div
                className="tiptap-editor rounded-md border p-4 text-sm text-foreground space-y-3"
                dangerouslySetInnerHTML={{
                  __html: sanitizeProjectHtml(project.content),
                }}
              />
            ) : (
              <p className="text-sm text-muted-foreground italic">
                Aucun article rédigé.
              </p>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
