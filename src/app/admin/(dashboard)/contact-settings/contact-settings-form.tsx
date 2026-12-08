"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ContactActions } from "@/lib/actions/admin";
import { Button } from "@/ui/components/ui/button";
import { Input } from "@/ui/components/ui/input";
import { Label } from "@/ui/components/ui/label";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/ui/components/ui/card";

interface ContactSettingsFormProps {
  settings: {
    intro: string;
    email: string;
    city: string;
    region: string;
    responseDelay: string;
  } | null;
}

export function ContactSettingsForm({ settings }: ContactSettingsFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);

  async function handleSubmit(formData: FormData) {
    setLoading(true);
    setError(null);
    setSaved(false);
    const result = await ContactActions.saveSettings(formData);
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
      <CardHeader>
        <CardTitle>Coordonnées générales</CardTitle>
      </CardHeader>
      <CardContent>
        <form action={handleSubmit} className="space-y-4">
          <div className="grid gap-2">
            <Label htmlFor="intro">Texte d&apos;introduction</Label>
            <textarea
              id="intro"
              name="intro"
              defaultValue={settings?.intro ?? ""}
              required
              rows={3}
              className="flex min-h-[80px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="grid gap-2">
              <Label htmlFor="email">Email de contact</Label>
              <Input
                id="email"
                name="email"
                type="email"
                defaultValue={settings?.email ?? "contact@leomurail.fr"}
                required
                className="w-full"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="responseDelay">Délai de réponse</Label>
              <Input
                id="responseDelay"
                name="responseDelay"
                defaultValue={
                  settings?.responseDelay ?? "Sous 24 à 48h ouvrées"
                }
                required
                className="w-full"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="grid gap-2">
              <Label htmlFor="city">Ville (optionnel)</Label>
              <Input
                id="city"
                name="city"
                defaultValue={settings?.city ?? ""}
                placeholder="Optionnel (masqué si vide)"
                className="w-full"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="region">Région / Zone (optionnel)</Label>
              <Input
                id="region"
                name="region"
                defaultValue={settings?.region ?? ""}
                placeholder="Optionnel (masqué si vide)"
                className="w-full"
              />
            </div>
          </div>

          {error && (
            <p className="text-sm text-destructive font-medium">{error}</p>
          )}
          {saved && (
            <p className="text-sm text-emerald-500 font-medium">
              Coordonnées enregistrées.
            </p>
          )}

          <div className="flex justify-end">
            <Button type="submit" disabled={loading}>
              {loading ? "Enregistrement..." : "Enregistrer les coordonnées"}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
