import { notFound } from "next/navigation";
import { BrandActions } from "@/lib/actions/admin";
import { requireAdminOrRedirect } from "@/lib/security/session";
import { BrandProductForm } from "../brand-product-form";

export const dynamic = "force-dynamic";

export default async function EditBrandProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireAdminOrRedirect();
  const resolvedParams = await params;
  const id = Number(resolvedParams.id);
  if (!Number.isInteger(id) || id <= 0) return notFound();

  const product = await BrandActions.getProductById(id);
  if (!product) return notFound();

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-bold tracking-tight text-foreground">
        Modifier le produit : {product.name}
      </h1>
      <BrandProductForm product={product} />
    </div>
  );
}
