import { requireAdminOrRedirect } from "@/lib/security/session";
import { JourneyForm } from "../journey-form";

export const dynamic = "force-dynamic";

export default async function NewJourneyPage() {
  await requireAdminOrRedirect();

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-bold tracking-tight text-foreground">
        Nouvelle étape de parcours
      </h1>
      <JourneyForm />
    </div>
  );
}
