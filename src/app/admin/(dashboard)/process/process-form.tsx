"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { WorkProcessActions } from "@/lib/actions/admin";
import { Button } from "@/ui/components/ui/button";
import { Input } from "@/ui/components/ui/input";
import { Label } from "@/ui/components/ui/label";

interface ProcessFormProps {
  step?: {
    id: number;
    num: string;
    title: string;
    description: string;
    aiTag: string;
    aiText: string;
    order: number;
  };
}

export function ProcessForm({ step }: ProcessFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(formData: FormData) {
    setLoading(true);
    setError(null);
    const result = await WorkProcessActions.save(formData, step?.id);
    if (result.success) {
      router.push("/admin/process");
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
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="grid gap-2">
          <Label htmlFor="num">Numéro</Label>
          <Input
            id="num"
            name="num"
            defaultValue={step?.num ?? "01"}
            required
            placeholder="01"
            className="w-full"
          />
        </div>
        <div className="grid gap-2 sm:col-span-2">
          <Label htmlFor="title">Titre de l&apos;étape</Label>
          <Input
            id="title"
            name="title"
            defaultValue={step?.title}
            required
            placeholder="Ex: Cadrage et Déconstruction"
            className="w-full"
          />
        </div>
      </div>

      <div className="grid gap-2">
        <Label htmlFor="description">Description</Label>
        <textarea
          id="description"
          name="description"
          defaultValue={step?.description}
          required
          rows={3}
          className="flex min-h-[90px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
        />
      </div>

      <div className="grid gap-2">
        <Label htmlFor="aiTag">Libellé encart IA</Label>
        <Input
          id="aiTag"
          name="aiTag"
          defaultValue={step?.aiTag ?? "Et l'IA dans tout ça ?"}
          required
          className="w-full"
        />
      </div>

      <div className="grid gap-2">
        <Label htmlFor="aiText">Texte encart IA</Label>
        <textarea
          id="aiText"
          name="aiText"
          defaultValue={step?.aiText}
          required
          rows={3}
          className="flex min-h-[90px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
        />
      </div>

      <div className="grid gap-2 max-w-[180px]">
        <Label htmlFor="order">Ordre d&apos;affichage</Label>
        <Input
          id="order"
          name="order"
          type="number"
          min={0}
          defaultValue={step?.order ?? 0}
          className="w-full"
        />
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
            : step
              ? "Enregistrer les modifications"
              : "Créer l'étape"}
        </Button>
      </div>
    </form>
  );
}
