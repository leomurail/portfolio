"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { BrandActions } from "@/lib/actions/admin";
import { Button } from "@/ui/components/ui/button";
import { Input } from "@/ui/components/ui/input";
import { Label } from "@/ui/components/ui/label";

interface BrandProductFormProps {
  product?: {
    id: number;
    name: string;
    collection: string;
    productImg: string;
    posterImg: string;
    videoUrl: string;
    desc: string;
    isFeatured: boolean;
    order: number;
  };
}

export function BrandProductForm({ product }: BrandProductFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(formData: FormData) {
    setLoading(true);
    setError(null);
    const result = await BrandActions.saveProduct(formData, product?.id);
    if (result.success) {
      router.push("/admin/brand/products");
      router.refresh();
    } else if (result.unauthorized) {
      router.replace("/admin/login?reason=expired");
      router.refresh();
    } else {
      setError(result.error || "Une erreur est survenue");
      setLoading(false);
    }
  }

  return (
    <form
      action={handleSubmit}
      className="space-y-4 max-w-2xl bg-card p-6 rounded-lg border"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="grid gap-2">
          <Label htmlFor="name">Nom du produit</Label>
          <Input
            id="name"
            name="name"
            defaultValue={product?.name}
            required
            placeholder="Ex: Tee-shirt Oversize Vert"
            className="w-full"
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="collection">Collection / Sous-titre</Label>
          <Input
            id="collection"
            name="collection"
            defaultValue={product?.collection}
            required
            placeholder="Ex: CLIVER — Collection 01"
            className="w-full"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="grid gap-2">
          <Label htmlFor="productImg">Visuel produit (Path ou HTTPS)</Label>
          <Input
            id="productImg"
            name="productImg"
            defaultValue={product?.productImg}
            required
            placeholder="/img/pages/brand/products/..."
            className="w-full"
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="posterImg">Image poster (Path ou HTTPS)</Label>
          <Input
            id="posterImg"
            name="posterImg"
            defaultValue={product?.posterImg}
            required
            placeholder="/img/pages/brand/..."
            className="w-full"
          />
        </div>
      </div>

      <div className="grid gap-2">
        <Label htmlFor="videoUrl">URL Vidéo Embed</Label>
        <Input
          id="videoUrl"
          name="videoUrl"
          defaultValue={product?.videoUrl}
          required
          placeholder="https://www.youtube.com/embed/..."
          className="w-full"
        />
      </div>

      <div className="grid gap-2">
        <Label htmlFor="desc">Description</Label>
        <textarea
          id="desc"
          name="desc"
          defaultValue={product?.desc}
          required
          rows={4}
          className="flex min-h-[100px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
        <div className="grid gap-2 max-w-[180px]">
          <Label htmlFor="order">Ordre d&apos;affichage</Label>
          <Input
            id="order"
            name="order"
            type="number"
            min={0}
            defaultValue={product?.order ?? 0}
            className="w-full"
          />
        </div>
        <label className="flex items-center gap-2 cursor-pointer text-sm pt-4">
          <input
            type="checkbox"
            name="isFeatured"
            defaultChecked={product?.isFeatured ?? false}
            className="rounded border-input"
          />
          <span>Mettre en avant sur la vitrine (Bento)</span>
        </label>
      </div>

      {error && <p className="text-sm text-destructive font-medium">{error}</p>}

      <div className="flex justify-end gap-2 pt-4">
        <Button
          variant="outline"
          type="button"
          onClick={() => router.back()}
          disabled={loading}
        >
          Annuler
        </Button>
        <Button type="submit" disabled={loading}>
          {loading
            ? "Chargement..."
            : product
              ? "Enregistrer les modifications"
              : "Créer le produit"}
        </Button>
      </div>
    </form>
  );
}
