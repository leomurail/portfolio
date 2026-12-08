"use client";

import { FaqActions } from "@/lib/actions/admin";
import { ConfirmDeleteButton } from "@/ui/components/admin/confirm-delete-button";

export function DeleteFaqButton({ id }: { id: number }) {
  return <ConfirmDeleteButton onDelete={() => FaqActions.delete(id)} />;
}
