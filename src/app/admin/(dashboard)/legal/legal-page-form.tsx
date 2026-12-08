"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { LegalActions } from "@/lib/actions/admin";
import { Button } from "@/ui/components/ui/button";
import { Input } from "@/ui/components/ui/input";
import { Label } from "@/ui/components/ui/label";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/ui/components/ui/card";

interface LegalPageFormProps {
  slug: "mentions-legales" | "politique-de-confidentialite";
  defaultTitle: string;
  initialTitle?: string;
  initialContent?: string;
  updatedAt?: Date | string | null;
}

export function LegalPageForm({
  slug,
  defaultTitle,
  initialTitle,
  initialContent,
  updatedAt,
}: LegalPageFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);

  async function handleSubmit(formData: FormData) {
    setLoading(true);
    setError(null);
    setSaved(false);
    formData.set("slug", slug);
    const result = await LegalActions.save(formData);
    if (result.success) {
      setSaved(true);
      setLoading(false);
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
    <Card className="max-w-4xl">
      <CardHeader className="flex flex-row items-center justify-between gap-4">
        <div>
          <CardTitle>{defaultTitle}</CardTitle>
          {updatedAt && (
            <p className="text-xs text-muted-foreground mt-1">
              Dernière mise à jour :{" "}
              {new Date(updatedAt).toLocaleDateString("fr-FR")}
            </p>
          )}
        </div>
        <Button variant="outline" size="sm" asChild>
          <Link href={`/${slug}`} target="_blank">
            Voir la page
          </Link>
        </Button>
      </CardHeader>
      <CardContent>
        <form action={handleSubmit} className="space-y-4">
          <div className="grid gap-2">
            <Label htmlFor={`title-${slug}`}>Titre de la page</Label>
            <Input
              id={`title-${slug}`}
              name="title"
              defaultValue={initialTitle || defaultTitle}
              required
              className="w-full"
            />
          </div>

          <div className="grid gap-2">
            <Label htmlFor={`content-${slug}`}>
              Contenu (utilisez <code>## Titre</code> pour les sections et
              séparez les paragraphes par une ligne vide)
            </Label>
            <textarea
              id={`content-${slug}`}
              name="content"
              defaultValue={initialContent || ""}
              required
              rows={12}
              className="flex min-h-[240px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            />
          </div>

          {error && (
            <p className="text-sm text-destructive font-medium">{error}</p>
          )}
          {saved && (
            <p className="text-sm text-emerald-500 font-medium">
              Page légale enregistrée.
            </p>
          )}

          <div className="flex justify-end">
            <Button type="submit" disabled={loading}>
              {loading ? "Enregistrement..." : "Enregistrer"}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
