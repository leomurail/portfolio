"use client";

import { WorkProcessActions } from "@/lib/actions/admin";
import { ConfirmDeleteButton } from "@/ui/components/admin/confirm-delete-button";

export function DeleteProcessButton({ id }: { id: number }) {
  return (
    <ConfirmDeleteButton onDelete={() => WorkProcessActions.delete(id)} />
  );
}
