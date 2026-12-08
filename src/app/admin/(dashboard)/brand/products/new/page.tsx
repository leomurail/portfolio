import { requireAdminOrRedirect } from "@/lib/security/session";
import { BrandProductForm } from "../brand-product-form";

export const dynamic = "force-dynamic";

export default async function NewBrandProductPage() {
  await requireAdminOrRedirect();

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-bold tracking-tight text-foreground">
        Nouveau produit CLIVER
      </h1>
      <BrandProductForm />
    </div>
  );
}
