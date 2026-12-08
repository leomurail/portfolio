"use client";

import { BrandActions } from "@/lib/actions/admin";
import { ConfirmDeleteButton } from "@/ui/components/admin/confirm-delete-button";

export function DeleteBrandProductButton({ id }: { id: number }) {
  return (
    <ConfirmDeleteButton onDelete={() => BrandActions.deleteProduct(id)} />
  );
}
