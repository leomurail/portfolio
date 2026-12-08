import { notFound } from "next/navigation";
import { FaqActions } from "@/lib/actions/admin";
import { requireAdminOrRedirect } from "@/lib/security/session";
import { FaqForm } from "../faq-form";

export const dynamic = "force-dynamic";

export default async function EditFaqPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireAdminOrRedirect();
  const resolvedParams = await params;
  const id = Number(resolvedParams.id);
  if (!Number.isInteger(id) || id <= 0) return notFound();

  const faq = await FaqActions.getById(id);
  if (!faq) return notFound();

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-bold tracking-tight text-foreground">
        Modifier la question FAQ
      </h1>
      <FaqForm faq={faq} />
    </div>
  );
}
