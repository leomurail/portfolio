import Link from "next/link";
import { WorkProcessActions } from "@/lib/actions/admin";
import { requireAdminOrRedirect } from "@/lib/security/session";
import { Button } from "@/ui/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/ui/components/ui/table";
import { DeleteProcessButton } from "./delete-button";

export const dynamic = "force-dynamic";

export default async function AdminProcessPage() {
  await requireAdminOrRedirect();
  const steps = await WorkProcessActions.getAll();

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight text-foreground">
          Processus de travail &amp; IA
        </h1>
        <Button asChild>
          <Link href="/admin/process/new">Ajouter une étape</Link>
        </Button>
      </div>

      <div className="rounded-md border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Ordre</TableHead>
              <TableHead>Numéro</TableHead>
              <TableHead>Titre</TableHead>
              <TableHead>Encart IA</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {steps.length === 0 && (
              <TableRow>
                <TableCell
                  colSpan={5}
                  className="text-center h-24 text-muted-foreground"
                >
                  Aucune étape enregistrée.
                </TableCell>
              </TableRow>
            )}
            {steps.map((step) => (
              <TableRow key={step.id}>
                <TableCell className="text-muted-foreground">
                  {step.order}
                </TableCell>
                <TableCell className="font-medium text-foreground">
                  {step.num}
                </TableCell>
                <TableCell className="text-foreground">{step.title}</TableCell>
                <TableCell className="text-muted-foreground max-w-xs truncate">
                  {step.aiText}
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-2">
                    <Button variant="outline" size="sm" asChild>
                      <Link href={`/admin/process/${step.id}`}>Modifier</Link>
                    </Button>
                    <DeleteProcessButton id={step.id} />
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
