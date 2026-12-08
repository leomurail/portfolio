"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { JourneyActions } from "@/lib/actions/admin";
import { Button } from "@/ui/components/ui/button";
import { Input } from "@/ui/components/ui/input";
import { Label } from "@/ui/components/ui/label";

interface JourneyFormProps {
  step?: {
    id: number;
    period: string;
    date: string;
    title: string;
    desc: string;
    order: number;
  };
}

export function JourneyForm({ step }: JourneyFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(formData: FormData) {
    setLoading(true);
    setError(null);
    const result = await JourneyActions.save(formData, step?.id);
    if (result.success) {
      router.push("/admin/journey");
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
          <Label htmlFor="period">Période (en-tête)</Label>
          <Input
            id="period"
            name="period"
            defaultValue={step?.period}
            required
            placeholder="Ex: 2023 — My Digital School"
            className="w-full"
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="date">Date (timeline)</Label>
          <Input
            id="date"
            name="date"
            defaultValue={step?.date}
            required
            placeholder="Ex: 2023"
            className="w-full"
          />
        </div>
      </div>

      <div className="grid gap-2">
        <Label htmlFor="title">Titre</Label>
        <Input
          id="title"
          name="title"
          defaultValue={step?.title}
          required
          placeholder="Ex: Rentrée à My Digital School"
          className="w-full"
        />
      </div>

      <div className="grid gap-2">
        <Label htmlFor="desc">Description</Label>
        <textarea
          id="desc"
          name="desc"
          defaultValue={step?.desc}
          required
          rows={5}
          className="flex min-h-[120px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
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
