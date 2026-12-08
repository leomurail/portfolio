import { requireAdminOrRedirect } from "@/lib/security/session";
import { FaqForm } from "../faq-form";

export const dynamic = "force-dynamic";

export default async function NewFaqPage() {
  await requireAdminOrRedirect();

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-bold tracking-tight text-foreground">
        Nouvelle question FAQ
      </h1>
      <FaqForm />
    </div>
  );
}
