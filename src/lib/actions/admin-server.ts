"use server";

import { revalidatePath } from "next/cache";
import {
  UnauthorizedError,
  requireAdminSession,
} from "@/lib/security/session";
import {
  AdminCategoryService,
  AdminProjectService,
  AdminTagService,
  AdminThumbnailService,
  type CrudActionResult,
} from "@/lib/services/admin-crud.service";

function handleActionError(
  error: unknown,
  fallbackMessage: string,
): CrudActionResult {
  if (error instanceof UnauthorizedError) {
    return {
      success: false,
      unauthorized: true,
      error: "Session expirée. Veuillez vous reconnecter.",
    };
  }
  return {
    success: false,
    error: fallbackMessage,
  };
}

// ==========================================
// CATEGORY ACTIONS (ALL AUTHENTICATED SERVER-SIDE)
// ==========================================

export async function categoryGetAll() {
  const admin = await requireAdminSession();
  return await AdminCategoryService.list(admin);
}

export async function categoryGetById(id: number) {
  const admin = await requireAdminSession();
  return await AdminCategoryService.getById(admin, id);
}

export async function categoryDelete(id: number): Promise<CrudActionResult> {
  try {
    const admin = await requireAdminSession();
    const result = await AdminCategoryService.delete(admin, id);
    if (result.success) {
      revalidatePath("/admin/categories");
      revalidatePath("/projects");
      revalidatePath("/");
    }
    return result;
  } catch (error) {
    return handleActionError(
      error,
      "Erreur, la catégorie est peut-être liée à un projet.",
    );
  }
}

export async function categorySave(
  formData: FormData,
  id?: number,
): Promise<CrudActionResult> {
  try {
    const admin = await requireAdminSession();
    const result = await AdminCategoryService.save(admin, formData, id);
    if (result.success) {
      revalidatePath("/admin/categories");
      revalidatePath("/projects");
      revalidatePath("/");
    }
    return result;
  } catch (error) {
    return handleActionError(error, "Erreur lors de la sauvegarde.");
  }
}

// ==========================================
// TAG ACTIONS (ALL AUTHENTICATED SERVER-SIDE)
// ==========================================

export async function tagGetAll() {
  const admin = await requireAdminSession();
  return await AdminTagService.list(admin);
}

export async function tagGetById(id: number) {
  const admin = await requireAdminSession();
  return await AdminTagService.getById(admin, id);
}

export async function tagDelete(id: number): Promise<CrudActionResult> {
  try {
    const admin = await requireAdminSession();
    const result = await AdminTagService.delete(admin, id);
    if (result.success) {
      revalidatePath("/admin/tags");
      revalidatePath("/projects");
    }
    return result;
  } catch (error) {
    return handleActionError(
      error,
      "Erreur, le tag est peut-être lié à un projet.",
    );
  }
}

export async function tagSave(
  formData: FormData,
  id?: number,
): Promise<CrudActionResult> {
  try {
    const admin = await requireAdminSession();
    const result = await AdminTagService.save(admin, formData, id);
    if (result.success) {
      revalidatePath("/admin/tags");
      revalidatePath("/projects");
    }
    return result;
  } catch (error) {
    return handleActionError(error, "Erreur lors de la sauvegarde.");
  }
}

// ==========================================
// THUMBNAIL ACTIONS (ALL AUTHENTICATED SERVER-SIDE)
// ==========================================

export async function thumbnailGetAll() {
  const admin = await requireAdminSession();
  return await AdminThumbnailService.list(admin);
}

export async function thumbnailGetById(id: number) {
  const admin = await requireAdminSession();
  return await AdminThumbnailService.getById(admin, id);
}

export async function thumbnailDelete(id: number): Promise<CrudActionResult> {
  try {
    const admin = await requireAdminSession();
    const result = await AdminThumbnailService.delete(admin, id);
    if (result.success) {
      revalidatePath("/admin/thumbnails");
      revalidatePath("/projects");
      revalidatePath("/");
    }
    return result;
  } catch (error) {
    return handleActionError(
      error,
      "Erreur, la miniature est liée à un projet.",
    );
  }
}

export async function thumbnailSave(
  formData: FormData,
  id?: number,
): Promise<CrudActionResult> {
  try {
    const admin = await requireAdminSession();
    const result = await AdminThumbnailService.save(admin, formData, id);
    if (result.success) {
      revalidatePath("/admin/thumbnails");
      revalidatePath("/projects");
      revalidatePath("/");
    }
    return result;
  } catch (error) {
    return handleActionError(error, "Erreur lors de la sauvegarde.");
  }
}

// ==========================================
// PROJECT ACTIONS (ALL AUTHENTICATED SERVER-SIDE)
// ==========================================

export async function projectGetAll() {
  const admin = await requireAdminSession();
  return await AdminProjectService.list(admin);
}

export async function projectGetById(id: number) {
  const admin = await requireAdminSession();
  return await AdminProjectService.getById(admin, id);
}

export async function projectSave(
  formData: FormData,
  id?: number,
): Promise<CrudActionResult> {
  try {
    const admin = await requireAdminSession();
    const result = await AdminProjectService.save(admin, formData, id);
    if (result.success) {
      revalidatePath("/admin/projects");
      revalidatePath("/projects", "layout");
      revalidatePath("/");
    }
    return result;
  } catch (error) {
    return handleActionError(error, "Erreur lors de la sauvegarde.");
  }
}

export async function projectDelete(id: number): Promise<CrudActionResult> {
  try {
    const admin = await requireAdminSession();
    const result = await AdminProjectService.delete(admin, id);
    if (result.success) {
      revalidatePath("/admin/projects");
      revalidatePath("/projects", "layout");
      revalidatePath("/");
    }
    return result;
  } catch (error) {
    return handleActionError(error, "Erreur lors de la suppression.");
  }
}
