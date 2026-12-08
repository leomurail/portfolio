"use client";

import { SkillActions } from "@/lib/actions/admin";
import { ConfirmDeleteButton } from "@/ui/components/admin/confirm-delete-button";

export function DeleteSkillCategoryButton({ id }: { id: number }) {
  return (
    <ConfirmDeleteButton onDelete={() => SkillActions.deleteCategory(id)} />
  );
}
