import Link from "next/link";
import { SkillActions } from "@/lib/actions/admin";
import { requireAdminOrRedirect } from "@/lib/security/session";
import { DynamicIcon } from "@/ui/components/icons/dynamic-icon";
import { Button } from "@/ui/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/ui/components/ui/table";
import { DeleteSkillCategoryButton } from "./delete-button";

export const dynamic = "force-dynamic";

export default async function AdminSkillsPage() {
  await requireAdminOrRedirect();
  const categories = await SkillActions.getAll();

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight text-foreground">
          Compétences &amp; Outils
        </h1>
        <Button asChild>
          <Link href="/admin/skills/new">Ajouter un pôle</Link>
        </Button>
      </div>

      <div className="rounded-md border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Ordre</TableHead>
              <TableHead>Icône</TableHead>
              <TableHead>Titre</TableHead>
              <TableHead>Outils</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {categories.length === 0 && (
              <TableRow>
                <TableCell
                  colSpan={5}
                  className="text-center h-24 text-muted-foreground"
                >
                  Aucun pôle de compétences enregistré.
                </TableCell>
              </TableRow>
            )}
            {categories.map((cat) => (
              <TableRow key={cat.id}>
                <TableCell className="text-muted-foreground">
                  {cat.order}
                </TableCell>
                <TableCell>
                  <div className="inline-flex h-8 w-8 items-center justify-center rounded-md border bg-muted/40">
                    <DynamicIcon value={cat.icon} size={18} />
                  </div>
                </TableCell>
                <TableCell className="font-medium text-foreground">
                  {cat.title}
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {cat.tools.length} outil{cat.tools.length > 1 ? "s" : ""}
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-2">
                    <Button variant="outline" size="sm" asChild>
                      <Link href={`/admin/skills/${cat.id}`}>
                        Modifier &amp; Outils
                      </Link>
                    </Button>
                    <DeleteSkillCategoryButton id={cat.id} />
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
