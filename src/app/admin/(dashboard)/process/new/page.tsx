import { requireAdminOrRedirect } from "@/lib/security/session";
import { ProcessForm } from "../process-form";

export const dynamic = "force-dynamic";

export default async function NewProcessPage() {
  await requireAdminOrRedirect();

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-bold tracking-tight text-foreground">
        Nouvelle étape du processus
      </h1>
      <ProcessForm />
    </div>
  );
}
