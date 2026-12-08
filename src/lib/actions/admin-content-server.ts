"use server";

import { revalidatePath } from "next/cache";
import {
  UnauthorizedError,
  requireAdminSession,
} from "@/lib/security/session";
import type { CrudActionResult } from "@/lib/services/admin-crud.service";
import {
  AdminBrandService,
  AdminContactService,
  AdminFaqService,
  AdminJourneyService,
  AdminLegalService,
  AdminSkillService,
  AdminWorkProcessService,
} from "@/lib/services/admin-content.service";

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
// JOURNEY ACTIONS
// ==========================================

export async function journeyGetAll() {
  const admin = await requireAdminSession();
  return await AdminJourneyService.list(admin);
}

export async function journeyGetById(id: number) {
  const admin = await requireAdminSession();
  return await AdminJourneyService.getById(admin, id);
}

export async function journeySave(
  formData: FormData,
  id?: number,
): Promise<CrudActionResult> {
  try {
    const admin = await requireAdminSession();
    const result = await AdminJourneyService.save(admin, formData, id);
    if (result.success) {
      revalidatePath("/admin/journey");
      revalidatePath("/");
      revalidatePath("/about");
    }
    return result;
  } catch (error) {
    return handleActionError(error, "Erreur lors de la sauvegarde du parcours.");
  }
}

export async function journeyDelete(id: number): Promise<CrudActionResult> {
  try {
    const admin = await requireAdminSession();
    const result = await AdminJourneyService.delete(admin, id);
    if (result.success) {
      revalidatePath("/admin/journey");
      revalidatePath("/");
      revalidatePath("/about");
    }
    return result;
  } catch (error) {
    return handleActionError(error, "Erreur lors de la suppression.");
  }
}

// ==========================================
// SKILLS & TOOLS ACTIONS
// ==========================================

export async function skillGetAll() {
  const admin = await requireAdminSession();
  return await AdminSkillService.list(admin);
}

export async function skillGetById(id: number) {
  const admin = await requireAdminSession();
  return await AdminSkillService.getById(admin, id);
}

export async function skillSaveCategory(
  formData: FormData,
  id?: number,
): Promise<CrudActionResult> {
  try {
    const admin = await requireAdminSession();
    const result = await AdminSkillService.saveCategory(admin, formData, id);
    if (result.success) {
      revalidatePath("/admin/skills");
      revalidatePath("/about");
    }
    return result;
  } catch (error) {
    return handleActionError(
      error,
      "Erreur lors de la sauvegarde (vérifiez l'unicité du slug).",
    );
  }
}

export async function skillDeleteCategory(id: number): Promise<CrudActionResult> {
  try {
    const admin = await requireAdminSession();
    const result = await AdminSkillService.deleteCategory(admin, id);
    if (result.success) {
      revalidatePath("/admin/skills");
      revalidatePath("/about");
    }
    return result;
  } catch (error) {
    return handleActionError(error, "Erreur lors de la suppression.");
  }
}

export async function skillSaveTool(
  formData: FormData,
  id?: number,
): Promise<CrudActionResult> {
  try {
    const admin = await requireAdminSession();
    const result = await AdminSkillService.saveTool(admin, formData, id);
    if (result.success) {
      const catId = formData.get("skillCategoryId");
      if (catId) revalidatePath(`/admin/skills/${catId}`);
      revalidatePath("/admin/skills");
      revalidatePath("/about");
    }
    return result;
  } catch (error) {
    return handleActionError(error, "Erreur lors de la sauvegarde de l'outil.");
  }
}

export async function skillDeleteTool(
  id: number,
  skillCategoryId?: number,
): Promise<CrudActionResult> {
  try {
    const admin = await requireAdminSession();
    const result = await AdminSkillService.deleteTool(admin, id);
    if (result.success) {
      if (skillCategoryId) revalidatePath(`/admin/skills/${skillCategoryId}`);
      revalidatePath("/admin/skills");
      revalidatePath("/about");
    }
    return result;
  } catch (error) {
    return handleActionError(error, "Erreur lors de la suppression.");
  }
}

// ==========================================
// WORK PROCESS ACTIONS
// ==========================================

export async function workProcessGetAll() {
  const admin = await requireAdminSession();
  return await AdminWorkProcessService.list(admin);
}

export async function workProcessGetById(id: number) {
  const admin = await requireAdminSession();
  return await AdminWorkProcessService.getById(admin, id);
}

export async function workProcessSave(
  formData: FormData,
  id?: number,
): Promise<CrudActionResult> {
  try {
    const admin = await requireAdminSession();
    const result = await AdminWorkProcessService.save(admin, formData, id);
    if (result.success) {
      revalidatePath("/admin/process");
      revalidatePath("/");
    }
    return result;
  } catch (error) {
    return handleActionError(error, "Erreur lors de la sauvegarde.");
  }
}

export async function workProcessDelete(id: number): Promise<CrudActionResult> {
  try {
    const admin = await requireAdminSession();
    const result = await AdminWorkProcessService.delete(admin, id);
    if (result.success) {
      revalidatePath("/admin/process");
      revalidatePath("/");
    }
    return result;
  } catch (error) {
    return handleActionError(error, "Erreur lors de la suppression.");
  }
}

// ==========================================
// FAQ ACTIONS
// ==========================================

export async function faqGetAll() {
  const admin = await requireAdminSession();
  return await AdminFaqService.list(admin);
}

export async function faqGetById(id: number) {
  const admin = await requireAdminSession();
  return await AdminFaqService.getById(admin, id);
}

export async function faqSave(
  formData: FormData,
  id?: number,
): Promise<CrudActionResult> {
  try {
    const admin = await requireAdminSession();
    const result = await AdminFaqService.save(admin, formData, id);
    if (result.success) {
      revalidatePath("/admin/faq");
      revalidatePath("/about");
    }
    return result;
  } catch (error) {
    return handleActionError(error, "Erreur lors de la sauvegarde.");
  }
}

export async function faqDelete(id: number): Promise<CrudActionResult> {
  try {
    const admin = await requireAdminSession();
    const result = await AdminFaqService.delete(admin, id);
    if (result.success) {
      revalidatePath("/admin/faq");
      revalidatePath("/about");
    }
    return result;
  } catch (error) {
    return handleActionError(error, "Erreur lors de la suppression.");
  }
}

// ==========================================
// BRAND (CLIVER) ACTIONS
// ==========================================

export async function brandProductGetAll() {
  const admin = await requireAdminSession();
  return await AdminBrandService.listProducts(admin);
}

export async function brandProductGetById(id: number) {
  const admin = await requireAdminSession();
  return await AdminBrandService.getProductById(admin, id);
}

export async function brandProductSave(
  formData: FormData,
  id?: number,
): Promise<CrudActionResult> {
  try {
    const admin = await requireAdminSession();
    const result = await AdminBrandService.saveProduct(admin, formData, id);
    if (result.success) {
      revalidatePath("/admin/brand/products");
      revalidatePath("/brand");
      revalidatePath("/");
    }
    return result;
  } catch (error) {
    return handleActionError(error, "Erreur lors de la sauvegarde du produit.");
  }
}

export async function brandProductDelete(id: number): Promise<CrudActionResult> {
  try {
    const admin = await requireAdminSession();
    const result = await AdminBrandService.deleteProduct(admin, id);
    if (result.success) {
      revalidatePath("/admin/brand/products");
      revalidatePath("/brand");
      revalidatePath("/");
    }
    return result;
  } catch (error) {
    return handleActionError(error, "Erreur lors de la suppression.");
  }
}

// ==========================================
// CONTACT & SOCIAL ACTIONS
// ==========================================

export async function contactGetSettings() {
  const admin = await requireAdminSession();
  return await AdminContactService.getSettings(admin);
}

export async function contactSaveSettings(
  formData: FormData,
): Promise<CrudActionResult> {
  try {
    const admin = await requireAdminSession();
    const result = await AdminContactService.saveSettings(admin, formData);
    if (result.success) {
      revalidatePath("/admin/contact-settings");
      revalidatePath("/contact");
    }
    return result;
  } catch (error) {
    return handleActionError(error, "Erreur lors de la sauvegarde.");
  }
}

export async function socialLinkGetAll() {
  const admin = await requireAdminSession();
  return await AdminContactService.listSocialLinks(admin);
}

export async function socialLinkSave(
  formData: FormData,
  id?: number,
): Promise<CrudActionResult> {
  try {
    const admin = await requireAdminSession();
    const result = await AdminContactService.saveSocialLink(
      admin,
      formData,
      id,
    );
    if (result.success) {
      revalidatePath("/admin/contact-settings");
      revalidatePath("/contact");
      revalidatePath("/", "layout");
      revalidatePath("/brand");
    }
    return result;
  } catch (error) {
    return handleActionError(error, "Erreur lors de la sauvegarde du réseau.");
  }
}

export async function socialLinkDelete(id: number): Promise<CrudActionResult> {
  try {
    const admin = await requireAdminSession();
    const result = await AdminContactService.deleteSocialLink(admin, id);
    if (result.success) {
      revalidatePath("/admin/contact-settings");
      revalidatePath("/contact");
      revalidatePath("/", "layout");
      revalidatePath("/brand");
    }
    return result;
  } catch (error) {
    return handleActionError(error, "Erreur lors de la suppression.");
  }
}

export async function socialLinkReorder(
  orderedIds: number[],
): Promise<CrudActionResult> {
  try {
    const admin = await requireAdminSession();
    const result = await AdminContactService.reorderSocialLinks(
      admin,
      orderedIds,
    );
    if (result.success) {
      revalidatePath("/admin/contact-settings");
      revalidatePath("/contact");
      revalidatePath("/", "layout");
      revalidatePath("/brand");
    }
    return result;
  } catch (error) {
    return handleActionError(error, "Erreur lors du réordonnancement.");
  }
}

export async function contactReasonGetAll() {
  const admin = await requireAdminSession();
  return await AdminContactService.listReasons(admin);
}

export async function contactReasonSave(
  formData: FormData,
  id?: number,
): Promise<CrudActionResult> {
  try {
    const admin = await requireAdminSession();
    const result = await AdminContactService.saveReason(admin, formData, id);
    if (result.success) {
      revalidatePath("/admin/contact-settings");
      revalidatePath("/contact");
    }
    return result;
  } catch (error) {
    return handleActionError(error, "Erreur lors de la sauvegarde du motif.");
  }
}

export async function contactReasonDelete(
  id: number,
): Promise<CrudActionResult> {
  try {
    const admin = await requireAdminSession();
    const result = await AdminContactService.deleteReason(admin, id);
    if (result.success) {
      revalidatePath("/admin/contact-settings");
      revalidatePath("/contact");
    }
    return result;
  } catch (error) {
    return handleActionError(error, "Erreur lors de la suppression.");
  }
}

export async function contactReasonReorder(
  orderedIds: number[],
): Promise<CrudActionResult> {
  try {
    const admin = await requireAdminSession();
    const result = await AdminContactService.reorderReasons(admin, orderedIds);
    if (result.success) {
      revalidatePath("/admin/contact-settings");
      revalidatePath("/contact");
    }
    return result;
  } catch (error) {
    return handleActionError(error, "Erreur lors du réordonnancement.");
  }
}

// ==========================================
// LEGAL PAGES ACTIONS
// ==========================================

export async function legalPageGetAll() {
  const admin = await requireAdminSession();
  return await AdminLegalService.list(admin);
}

export async function legalPageSave(
  formData: FormData,
): Promise<CrudActionResult> {
  try {
    const admin = await requireAdminSession();
    const result = await AdminLegalService.save(admin, formData);
    if (result.success) {
      revalidatePath("/admin/legal");
      revalidatePath("/mentions-legales");
      revalidatePath("/politique-de-confidentialite");
    }
    return result;
  } catch (error) {
    return handleActionError(error, "Erreur lors de la sauvegarde.");
  }
}
