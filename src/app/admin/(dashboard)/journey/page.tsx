import Link from "next/link";
import { JourneyActions } from "@/lib/actions/admin";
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
import { DeleteJourneyButton } from "./delete-button";

export const dynamic = "force-dynamic";

export default async function AdminJourneyPage() {
  await requireAdminOrRedirect();
  const steps = await JourneyActions.getAll();

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight text-foreground">
          Parcours / Timeline
        </h1>
        <Button asChild>
          <Link href="/admin/journey/new">Ajouter une étape</Link>
        </Button>
      </div>

      <div className="rounded-md border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Ordre</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Période</TableHead>
              <TableHead>Titre</TableHead>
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
                  {step.date}
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {step.period}
                </TableCell>
                <TableCell className="text-foreground">{step.title}</TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-2">
                    <Button variant="outline" size="sm" asChild>
                      <Link href={`/admin/journey/${step.id}`}>Modifier</Link>
                    </Button>
                    <DeleteJourneyButton id={step.id} />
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
