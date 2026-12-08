"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { SkillActions } from "@/lib/actions/admin";
import { IconPicker } from "@/ui/components/admin/icon-picker";
import { Button } from "@/ui/components/ui/button";
import { Input } from "@/ui/components/ui/input";
import { Label } from "@/ui/components/ui/label";

interface SkillCategoryFormProps {
  skillCategory?: {
    id: number;
    slug: string;
    title: string;
    desc: string;
    icon: string;
    order: number;
  };
}

export function SkillCategoryForm({ skillCategory }: SkillCategoryFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);

  async function handleSubmit(formData: FormData) {
    setLoading(true);
    setError(null);
    setSaved(false);
    const result = await SkillActions.saveCategory(formData, skillCategory?.id);
    if (result.success) {
      if (skillCategory) {
        setSaved(true);
        setLoading(false);
        router.refresh();
      } else {
        router.push("/admin/skills");
        router.refresh();
      }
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
          <Label htmlFor="title">Titre du pôle</Label>
          <Input
            id="title"
            name="title"
            defaultValue={skillCategory?.title}
            required
            placeholder="Ex: Développement web"
            className="w-full"
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="slug">Slug</Label>
          <Input
            id="slug"
            name="slug"
            defaultValue={skillCategory?.slug}
            required
            placeholder="ex: code-editing"
            className="w-full"
          />
        </div>
      </div>

      <div className="grid gap-2">
        <Label htmlFor="desc">Description</Label>
        <textarea
          id="desc"
          name="desc"
          defaultValue={skillCategory?.desc}
          required
          rows={5}
          className="flex min-h-[120px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
        />
      </div>

      <IconPicker
        name="icon"
        defaultValue={skillCategory?.icon ?? "custom:code-editing"}
        label="Icône du pôle"
      />

      <div className="grid gap-2 max-w-[180px]">
        <Label htmlFor="order">Ordre d&apos;affichage</Label>
        <Input
          id="order"
          name="order"
          type="number"
          min={0}
          defaultValue={skillCategory?.order ?? 0}
          className="w-full"
        />
      </div>

      {error && <p className="text-sm text-destructive font-medium">{error}</p>}
      {saved && (
        <p className="text-sm text-emerald-500 font-medium">
          Pôle enregistré avec succès.
        </p>
      )}

      <div className="flex justify-end gap-2 pt-4">
        <Button
          variant="outline"
          type="button"
          onClick={() => router.push("/admin/skills")}
          disabled={loading}
        >
          Retour
        </Button>
        <Button type="submit" disabled={loading}>
          {loading
            ? "Chargement..."
            : skillCategory
              ? "Enregistrer les modifications"
              : "Créer le pôle"}
        </Button>
      </div>
    </form>
  );
}
