import { notFound } from "next/navigation";
import { JourneyActions } from "@/lib/actions/admin";
import { requireAdminOrRedirect } from "@/lib/security/session";
import { JourneyForm } from "../journey-form";

export const dynamic = "force-dynamic";

export default async function EditJourneyPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireAdminOrRedirect();
  const resolvedParams = await params;
  const id = Number(resolvedParams.id);
  if (!Number.isInteger(id) || id <= 0) return notFound();

  const step = await JourneyActions.getById(id);
  if (!step) return notFound();

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-bold tracking-tight text-foreground">
        Modifier l&apos;étape
      </h1>
      <JourneyForm step={step} />
    </div>
  );
}
