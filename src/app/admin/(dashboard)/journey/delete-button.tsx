"use client";

import { JourneyActions } from "@/lib/actions/admin";
import { ConfirmDeleteButton } from "@/ui/components/admin/confirm-delete-button";

export function DeleteJourneyButton({ id }: { id: number }) {
  return <ConfirmDeleteButton onDelete={() => JourneyActions.delete(id)} />;
}
