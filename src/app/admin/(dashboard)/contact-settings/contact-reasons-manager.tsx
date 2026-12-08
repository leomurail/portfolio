"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { GripVertical } from "lucide-react";
import { ContactActions } from "@/lib/actions/admin";
import { ConfirmDeleteButton } from "@/ui/components/admin/confirm-delete-button";
import { Button } from "@/ui/components/ui/button";
import { Input } from "@/ui/components/ui/input";
import { Label } from "@/ui/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/ui/components/ui/card";

interface ReasonItem {
  id: number;
  value: string;
  label: string;
  order: number;
}

export function ContactReasonsManager({
  reasons,
}: {
  reasons: ReasonItem[];
}) {
  const router = useRouter();
  const [items, setItems] = useState<ReasonItem[]>(reasons);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [draggedId, setDraggedId] = useState<number | null>(null);
  const [dragOverId, setDragOverId] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setItems(reasons);
  }, [reasons]);

  async function handleSave(formData: FormData, id?: number) {
    setLoading(true);
    setError(null);
    const result = await ContactActions.saveReason(formData, id);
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

  async function handleDrop(targetId: number) {
    if (draggedId === null || draggedId === targetId) {
      setDraggedId(null);
      setDragOverId(null);
      return;
    }

    const fromIndex = items.findIndex((item) => item.id === draggedId);
    const toIndex = items.findIndex((item) => item.id === targetId);
    if (fromIndex === -1 || toIndex === -1) return;

    const previous = items;
    const reordered = [...items];
    const [moved] = reordered.splice(fromIndex, 1);
    reordered.splice(toIndex, 0, moved);

    setItems(reordered);
    setDraggedId(null);
    setDragOverId(null);
    setError(null);

    const result = await ContactActions.reorderReasons(
      reordered.map((item) => item.id),
    );
    if (result.success) {
      router.refresh();
    } else if (result.unauthorized) {
      router.replace("/admin/login?reason=expired");
      router.refresh();
    } else {
      setItems(previous);
      setError(result.error || "Erreur lors du réordonnancement.");
    }
  }

  return (
    <Card className="max-w-4xl">
      <CardHeader>
        <CardTitle>Motifs du formulaire de contact ({items.length})</CardTitle>
        <CardDescription>
          Glissez une ligne pour changer l&apos;ordre d&apos;affichage dans le
          formulaire de contact.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {items.length > 0 && (
          <div className="space-y-2.5">
            {items.map((reason) => {
              const isEditing = editingId === reason.id;
              const isDragged = draggedId === reason.id;
              const isDragOver =
                dragOverId === reason.id && draggedId !== reason.id;

              return (
                <div
                  key={reason.id}
                  draggable={!isEditing}
                  onDragStart={(e) => {
                    setDraggedId(reason.id);
                    e.dataTransfer.effectAllowed = "move";
                  }}
                  onDragOver={(e) => {
                    if (draggedId === null) return;
                    e.preventDefault();
                    e.dataTransfer.dropEffect = "move";
                    if (dragOverId !== reason.id) {
                      setDragOverId(reason.id);
                    }
                  }}
                  onDrop={(e) => {
                    e.preventDefault();
                    void handleDrop(reason.id);
                  }}
                  onDragEnd={() => {
                    setDraggedId(null);
                    setDragOverId(null);
                  }}
                  className={`rounded-lg border p-3.5 transition-colors ${
                    isDragOver
                      ? "border-primary bg-accent/50"
                      : "bg-background/40"
                  } ${isDragged ? "opacity-50" : ""}`}
                >
                  {isEditing ? (
                    <form
                      action={(fd) => handleSave(fd, reason.id)}
                      className="space-y-4"
                    >
                      <input type="hidden" name="order" value={reason.order} />
                      <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-end">
                        <div className="sm:col-span-5 grid gap-1.5">
                          <Label htmlFor={`cr-value-${reason.id}`}>
                            Valeur (slug)
                          </Label>
                          <Input
                            id={`cr-value-${reason.id}`}
                            name="value"
                            defaultValue={reason.value}
                            required
                            className="w-full"
                          />
                        </div>
                        <div className="sm:col-span-7 grid gap-1.5">
                          <Label htmlFor={`cr-label-${reason.id}`}>
                            Libellé affiché
                          </Label>
                          <Input
                            id={`cr-label-${reason.id}`}
                            name="label"
                            defaultValue={reason.label}
                            required
                            className="w-full"
                          />
                        </div>
                      </div>
                      <div className="flex items-center justify-end gap-2 pt-3 border-t">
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
                        <span
                          title="Glisser pour réordonner"
                          className="cursor-grab active:cursor-grabbing text-muted-foreground hover:text-foreground shrink-0"
                        >
                          <GripVertical className="h-4 w-4" />
                        </span>
                        <div className="min-w-0">
                          <p className="text-sm font-medium truncate">
                            {reason.label}
                          </p>
                          <p className="text-xs text-muted-foreground truncate">
                            {reason.value}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => setEditingId(reason.id)}
                        >
                          Modifier
                        </Button>
                        <ConfirmDeleteButton
                          onDelete={() =>
                            ContactActions.deleteReason(reason.id)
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
          className="rounded-lg border bg-muted/10 p-3 space-y-2"
        >
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-center">
            <input type="hidden" name="order" value={items.length} />

            <div className="sm:col-span-4">
              <Input
                id="new-cr-value"
                name="value"
                aria-label="Valeur (slug)"
                required
                placeholder="Valeur (ex: freelance)"
                className="w-full"
              />
            </div>

            <div className="sm:col-span-6">
              <Input
                id="new-cr-label"
                name="label"
                aria-label="Libellé affiché"
                required
                placeholder="Libellé affiché (ex: Mission Freelance)"
                className="w-full"
              />
            </div>

            <div className="sm:col-span-2">
              <Button
                type="submit"
                size="sm"
                disabled={loading}
                className="h-9 w-full"
              >
                {loading ? "Ajout..." : "Ajouter"}
              </Button>
            </div>
          </div>

          {error && (
            <p className="text-sm text-destructive font-medium">{error}</p>
          )}
        </form>
      </CardContent>
    </Card>
  );
}
