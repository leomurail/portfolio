import Link from "next/link";
import { BrandActions } from "@/lib/actions/admin";
import { requireAdminOrRedirect } from "@/lib/security/session";
import { sanitizeThumbnailPath } from "@/lib/security/validation";
import { Button } from "@/ui/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/ui/components/ui/table";
import { DeleteBrandProductButton } from "./delete-button";

export const dynamic = "force-dynamic";

export default async function AdminBrandProductsPage() {
  await requireAdminOrRedirect();
  const products = await BrandActions.getProducts();

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight text-foreground">
          CLIVER — Produits &amp; Vidéos
        </h1>
        <Button asChild>
          <Link href="/admin/brand/products/new">Ajouter un produit</Link>
        </Button>
      </div>

      <div className="rounded-md border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Ordre</TableHead>
              <TableHead>Visuel</TableHead>
              <TableHead>Nom</TableHead>
              <TableHead>Collection</TableHead>
              <TableHead>Vitrine</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {products.length === 0 && (
              <TableRow>
                <TableCell
                  colSpan={6}
                  className="text-center h-24 text-muted-foreground"
                >
                  Aucun produit enregistré.
                </TableCell>
              </TableRow>
            )}
            {products.map((product) => (
              <TableRow key={product.id}>
                <TableCell className="text-muted-foreground">
                  {product.order}
                </TableCell>
                <TableCell>
                  <img
                    src={sanitizeThumbnailPath(product.productImg)}
                    alt={product.name}
                    className="h-10 w-10 object-contain rounded border p-1 bg-background"
                  />
                </TableCell>
                <TableCell className="font-medium text-foreground">
                  {product.name}
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {product.collection}
                </TableCell>
                <TableCell>
                  {product.isFeatured ? (
                    <span className="inline-flex items-center rounded-full bg-primary/15 px-2.5 py-0.5 text-xs font-medium text-primary">
                      En avant
                    </span>
                  ) : (
                    <span className="text-xs text-muted-foreground">—</span>
                  )}
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-2">
                    <Button variant="outline" size="sm" asChild>
                      <Link href={`/admin/brand/products/${product.id}`}>
                        Modifier
                      </Link>
                    </Button>
                    <DeleteBrandProductButton id={product.id} />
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
