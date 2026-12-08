"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { GripVertical } from "lucide-react";
import { ContactActions } from "@/lib/actions/admin";
import { DynamicIcon } from "@/ui/components/icons/dynamic-icon";
import { IconPicker } from "@/ui/components/admin/icon-picker";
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

interface SocialLinkItem {
  id: number;
  label: string;
  url: string;
  icon: string;
  placement: string;
  order: number;
}

type Placement = "personal" | "brand";

interface SocialLinkFormFieldsProps {
  idPrefix: string;
  placement: Placement;
  defaultOrder: number;
  defaultLabel?: string;
  defaultUrl?: string;
  defaultIcon?: string;
}

function SocialLinkFormFields({
  idPrefix,
  placement,
  defaultOrder,
  defaultLabel = "",
  defaultUrl = "",
  defaultIcon = "lucide:Globe",
}: SocialLinkFormFieldsProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-end">
      <input type="hidden" name="placement" value={placement} />
      <input type="hidden" name="order" value={defaultOrder} />

      <div className="sm:col-span-3 grid gap-1.5">
        <Label htmlFor={`${idPrefix}-label`}>Libellé</Label>
        <Input
          id={`${idPrefix}-label`}
          name="label"
          defaultValue={defaultLabel}
          required
          placeholder="Ex: GitHub"
          className="w-full"
        />
      </div>

      <div className="sm:col-span-5 grid gap-1.5">
        <Label htmlFor={`${idPrefix}-url`}>URL</Label>
        <Input
          id={`${idPrefix}-url`}
          name="url"
          defaultValue={defaultUrl}
          required
          placeholder="https://github.com/..."
          className="w-full"
        />
      </div>

      <div className="sm:col-span-4">
        <IconPicker name="icon" defaultValue={defaultIcon} label="Icône" />
      </div>
    </div>
  );
}

interface SocialLinksSectionProps {
  title: string;
  description: string;
  placement: Placement;
  initialLinks: SocialLinkItem[];
}

function SocialLinksSection({
  title,
  description,
  placement,
  initialLinks,
}: SocialLinksSectionProps) {
  const router = useRouter();
  const [items, setItems] = useState<SocialLinkItem[]>(initialLinks);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [draggedId, setDraggedId] = useState<number | null>(null);
  const [dragOverId, setDragOverId] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setItems(initialLinks);
  }, [initialLinks]);

  async function handleSave(formData: FormData, id?: number) {
    setLoading(true);
    setError(null);
    const result = await ContactActions.saveSocialLink(formData, id);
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

    const result = await ContactActions.reorderSocialLinks(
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
        <CardTitle>
          {title} ({items.length})
        </CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {items.length > 0 && (
          <div className="space-y-2.5">
            {items.map((link) => {
              const isEditing = editingId === link.id;
              const isDragged = draggedId === link.id;
              const isDragOver = dragOverId === link.id && draggedId !== link.id;

              return (
                <div
                  key={link.id}
                  draggable={!isEditing}
                  onDragStart={(e) => {
                    setDraggedId(link.id);
                    e.dataTransfer.effectAllowed = "move";
                  }}
                  onDragOver={(e) => {
                    if (draggedId === null) return;
                    e.preventDefault();
                    e.dataTransfer.dropEffect = "move";
                    if (dragOverId !== link.id) {
                      setDragOverId(link.id);
                    }
                  }}
                  onDrop={(e) => {
                    e.preventDefault();
                    void handleDrop(link.id);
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
                      action={(fd) => handleSave(fd, link.id)}
                      className="space-y-4"
                    >
                      <SocialLinkFormFields
                        idPrefix={`sl-${link.id}`}
                        placement={placement}
                        defaultOrder={link.order}
                        defaultLabel={link.label}
                        defaultUrl={link.url}
                        defaultIcon={link.icon}
                      />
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
                        <div className="inline-flex h-8 w-8 items-center justify-center rounded-md border bg-muted/40 shrink-0">
                          <DynamicIcon value={link.icon} size={18} />
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-medium truncate">
                            {link.label}
                          </p>
                          <p className="text-xs text-muted-foreground truncate">
                            {link.url}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => setEditingId(link.id)}
                        >
                          Modifier
                        </Button>
                        <ConfirmDeleteButton
                          onDelete={() =>
                            ContactActions.deleteSocialLink(link.id)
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
            <input type="hidden" name="placement" value={placement} />
            <input type="hidden" name="order" value={items.length} />

            <div className="sm:col-span-3">
              <Input
                id={`new-sl-${placement}-label`}
                name="label"
                aria-label="Libellé"
                required
                placeholder="Libellé (ex: GitHub)"
                className="w-full"
              />
            </div>

            <div className="sm:col-span-4">
              <Input
                id={`new-sl-${placement}-url`}
                name="url"
                aria-label="URL"
                required
                placeholder="https://..."
                className="w-full"
              />
            </div>

            <div className="sm:col-span-3">
              <IconPicker
                name="icon"
                defaultValue="lucide:Globe"
                label=""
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

export function SocialLinksManager({ links }: { links: SocialLinkItem[] }) {
  const personalLinks = links.filter((l) => l.placement !== "brand");
  const brandLinks = links.filter((l) => l.placement === "brand");

  return (
    <div className="space-y-6">
      <SocialLinksSection
        title="Réseaux personnels"
        description="Affichés sur le portfolio (en-tête, pied de page et page Contact). Glissez une ligne pour changer l'ordre."
        placement="personal"
        initialLinks={personalLinks}
      />
      <SocialLinksSection
        title="Réseaux de la marque (CLIVER)"
        description="Affichés pour la marque CLIVER. Glissez une ligne pour changer l'ordre."
        placement="brand"
        initialLinks={brandLinks}
      />
    </div>
  );
}
