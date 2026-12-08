"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { SkillActions } from "@/lib/actions/admin";
import { sanitizeThumbnailPath } from "@/lib/security/validation";
import { ConfirmDeleteButton } from "@/ui/components/admin/confirm-delete-button";
import { Button } from "@/ui/components/ui/button";
import { Input } from "@/ui/components/ui/input";
import { Label } from "@/ui/components/ui/label";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/ui/components/ui/card";

interface ToolItem {
  id: number;
  name: string;
  iconPath: string;
  order: number;
  skillCategoryId: number;
}

interface SkillToolsManagerProps {
  skillCategoryId: number;
  tools: ToolItem[];
}

export function SkillToolsManager({
  skillCategoryId,
  tools,
}: SkillToolsManagerProps) {
  const router = useRouter();
  const [editingId, setEditingId] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSave(formData: FormData, toolId?: number) {
    setLoading(true);
    setError(null);
    formData.set("skillCategoryId", String(skillCategoryId));
    const result = await SkillActions.saveTool(formData, toolId);
    if (result.success) {
      setEditingId(null);
      setLoading(false);
      router.refresh();
    } else if (result.unauthorized) {
      router.replace("/admin/login?reason=expired");
      router.refresh();
    } else {
      setError(result.error || "Erreur lors de la sauvegarde.");
      setLoading(false);
    }
  }

  return (
    <Card className="max-w-3xl">
      <CardHeader>
        <CardTitle>Outils &amp; logiciels associés ({tools.length})</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {tools.length > 0 && (
          <div className="space-y-3">
            {tools.map((tool) => {
              const isEditing = editingId === tool.id;
              return (
                <div
                  key={tool.id}
                  className="rounded-md border p-3 bg-background/40"
                >
                  {isEditing ? (
                    <form
                      action={(fd) => handleSave(fd, tool.id)}
                      className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end"
                    >
                      <div className="sm:col-span-4 grid gap-1.5">
                        <Label htmlFor={`tool-name-${tool.id}`}>Nom</Label>
                        <Input
                          id={`tool-name-${tool.id}`}
                          name="name"
                          defaultValue={tool.name}
                          required
                          className="w-full"
                        />
                      </div>
                      <div className="sm:col-span-5 grid gap-1.5">
                        <Label htmlFor={`tool-path-${tool.id}`}>
                          Chemin logo
                        </Label>
                        <Input
                          id={`tool-path-${tool.id}`}
                          name="iconPath"
                          defaultValue={tool.iconPath}
                          required
                          className="w-full"
                        />
                      </div>
                      <div className="sm:col-span-3 grid gap-1.5">
                        <Label htmlFor={`tool-order-${tool.id}`}>Ordre</Label>
                        <Input
                          id={`tool-order-${tool.id}`}
                          name="order"
                          type="number"
                          min={0}
                          defaultValue={tool.order}
                          className="w-full"
                        />
                      </div>
                      <div className="sm:col-span-12 flex justify-end gap-2">
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => setEditingId(null)}
                          disabled={loading}
                        >
                          Annuler
                        </Button>
                        <Button type="submit" size="sm" disabled={loading}>
                          Enregistrer
                        </Button>
                      </div>
                    </form>
                  ) : (
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <img
                          src={sanitizeThumbnailPath(tool.iconPath)}
                          alt={tool.name}
                          className="h-8 w-8 object-contain rounded border p-1 bg-background"
                        />
                        <div className="min-w-0">
                          <p className="text-sm font-medium truncate">
                            {tool.name}{" "}
                            <span className="text-xs text-muted-foreground font-normal">
                              (ordre : {tool.order})
                            </span>
                          </p>
                          <p className="text-xs text-muted-foreground truncate">
                            {tool.iconPath}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => setEditingId(tool.id)}
                        >
                          Modifier
                        </Button>
                        <ConfirmDeleteButton
                          onDelete={() =>
                            SkillActions.deleteTool(tool.id, skillCategoryId)
                          }
                        />
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        <form
          action={(fd) => handleSave(fd)}
          className="rounded-md border border-dashed p-4 space-y-3"
        >
          <p className="text-sm font-semibold">Ajouter un outil</p>
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
            <div className="sm:col-span-4 grid gap-1.5">
              <Label htmlFor="new-tool-name">Nom</Label>
              <Input
                id="new-tool-name"
                name="name"
                required
                placeholder="Ex: TypeScript"
                className="w-full"
              />
            </div>
            <div className="sm:col-span-6 grid gap-1.5">
              <Label htmlFor="new-tool-path">Chemin logo</Label>
              <Input
                id="new-tool-path"
                name="iconPath"
                required
                placeholder="/img/illu/apps/coding/typescript.webp"
                className="w-full"
              />
            </div>
            <div className="sm:col-span-2 grid gap-1.5">
              <Label htmlFor="new-tool-order">Ordre</Label>
              <Input
                id="new-tool-order"
                name="order"
                type="number"
                min={0}
                defaultValue={tools.length}
                className="w-full"
              />
            </div>
          </div>
          {error && (
            <p className="text-sm text-destructive font-medium">{error}</p>
          )}
          <div className="flex justify-end">
            <Button type="submit" size="sm" disabled={loading}>
              {loading ? "Ajout..." : "Ajouter l'outil"}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
