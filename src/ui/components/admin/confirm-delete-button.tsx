"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/ui/components/ui/button";
import type { CrudActionResult } from "@/lib/services/admin-crud.service";

interface ConfirmDeleteButtonProps {
  onDelete: () => Promise<CrudActionResult>;
  label?: string;
}

export function ConfirmDeleteButton({
  onDelete,
  label = "Supprimer",
}: ConfirmDeleteButtonProps) {
  const router = useRouter();
  const [confirming, setConfirming] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleDelete = async () => {
    if (!confirming) {
      setConfirming(true);
      setError(null);
      return;
    }

    setLoading(true);
    setError(null);
    const result = await onDelete();
    if (result.unauthorized) {
      router.replace("/admin/login?reason=expired");
      router.refresh();
      return;
    }
    if (!result.success) {
      setError(result.error || "Erreur lors de la suppression.");
      setConfirming(false);
    } else {
      router.refresh();
    }
    setLoading(false);
  };

  return (
    <div className="inline-flex items-center gap-1.5">
      {confirming && (
        <Button
          variant="outline"
          size="sm"
          type="button"
          onClick={() => setConfirming(false)}
          disabled={loading}
        >
          Annuler
        </Button>
      )}
      <Button
        variant="destructive"
        size="sm"
        type="button"
        onClick={handleDelete}
        disabled={loading}
      >
        {loading ? "..." : confirming ? "Confirmer ?" : label}
      </Button>
      {error && <span className="text-xs text-red-500">{error}</span>}
    </div>
  );
}
