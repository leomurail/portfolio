"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { FaqActions } from "@/lib/actions/admin";
import { Button } from "@/ui/components/ui/button";
import { Input } from "@/ui/components/ui/input";
import { Label } from "@/ui/components/ui/label";

interface FaqFormProps {
  faq?: {
    id: number;
    kicker: string;
    title: string;
    answer: string;
    order: number;
  };
}

export function FaqForm({ faq }: FaqFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(formData: FormData) {
    setLoading(true);
    setError(null);
    const result = await FaqActions.save(formData, faq?.id);
    if (result.success) {
      router.push("/admin/faq");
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
          <Label htmlFor="kicker">Kicker</Label>
          <Input
            id="kicker"
            name="kicker"
            defaultValue={faq?.kicker ?? "Question 01"}
            required
            placeholder="Ex: Question 01"
            className="w-full"
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="order">Ordre d&apos;affichage</Label>
          <Input
            id="order"
            name="order"
            type="number"
            min={0}
            defaultValue={faq?.order ?? 0}
            className="w-full"
          />
        </div>
      </div>

      <div className="grid gap-2">
        <Label htmlFor="title">Question</Label>
        <Input
          id="title"
          name="title"
          defaultValue={faq?.title}
          required
          placeholder="Ex: Pourquoi le digital ?"
          className="w-full"
        />
      </div>

      <div className="grid gap-2">
        <Label htmlFor="answer">Réponse</Label>
        <textarea
          id="answer"
          name="answer"
          defaultValue={faq?.answer}
          required
          rows={5}
          className="flex min-h-[120px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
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
            : faq
              ? "Enregistrer les modifications"
              : "Créer la question"}
        </Button>
      </div>
    </form>
  );
}
