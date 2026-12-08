import "server-only";
import { z } from "zod";
import type { AuthenticatedAdmin } from "@/lib/security/session";
import type { CrudActionResult } from "@/lib/services/admin-crud.service";
import {
  BrandProductSchema,
  ContactReasonSchema,
  ContactSettingsSchema,
  FaqItemSchema,
  JourneyStepSchema,
  LegalPageSchema,
  PositiveIntIdSchema,
  SkillCategorySchema,
  SkillToolSchema,
  SocialLinkSchema,
  WorkProcessStepSchema,
} from "@/lib/security/validation";
import { JourneyRepository } from "@/repositories/journey.repository";
import { SkillRepository } from "@/repositories/skill.repository";
import { WorkProcessRepository } from "@/repositories/work-process.repository";
import { FaqRepository } from "@/repositories/faq.repository";
import { BrandRepository } from "@/repositories/brand.repository";
import { ContactRepository } from "@/repositories/contact.repository";
import { LegalRepository } from "@/repositories/legal.repository";

function assertVerifiedAdmin(admin: AuthenticatedAdmin): void {
  if (!admin || !Number.isInteger(admin.id) || admin.role !== "admin") {
    throw new Error("Unauthorized");
  }
}

function firstValidationError(
  issues: { message?: string }[],
  fallback: string,
): CrudActionResult {
  return {
    success: false,
    error: issues[0]?.message || fallback,
  };
}

// ==========================================
// JOURNEY SERVICE
// ==========================================

export class AdminJourneyService {
  static async list(admin: AuthenticatedAdmin) {
    assertVerifiedAdmin(admin);
    return await JourneyRepository.getAll();
  }

  static async getById(admin: AuthenticatedAdmin, rawId: unknown) {
    assertVerifiedAdmin(admin);
    const id = PositiveIntIdSchema.parse(rawId);
    return await JourneyRepository.getById(id);
  }

  static async save(
    admin: AuthenticatedAdmin,
    formData: FormData,
    rawId?: unknown,
  ): Promise<CrudActionResult> {
    assertVerifiedAdmin(admin);
    const parsed = JourneyStepSchema.safeParse({
      period: formData.get("period"),
      date: formData.get("date"),
      title: formData.get("title"),
      desc: formData.get("desc"),
      order: formData.get("order") || 0,
    });
    if (!parsed.success) {
      return firstValidationError(
        parsed.error.issues,
        "Données de l'étape invalides.",
      );
    }

    if (rawId !== undefined && rawId !== null) {
      const id = PositiveIntIdSchema.parse(rawId);
      await JourneyRepository.update(id, parsed.data);
    } else {
      await JourneyRepository.create(parsed.data);
    }
    return { success: true };
  }

  static async delete(
    admin: AuthenticatedAdmin,
    rawId: unknown,
  ): Promise<CrudActionResult> {
    assertVerifiedAdmin(admin);
    const id = PositiveIntIdSchema.parse(rawId);
    await JourneyRepository.delete(id);
    return { success: true };
  }
}

// ==========================================
// SKILLS & TOOLS SERVICE
// ==========================================

export class AdminSkillService {
  static async list(admin: AuthenticatedAdmin) {
    assertVerifiedAdmin(admin);
    return await SkillRepository.getAllWithTools();
  }

  static async getById(admin: AuthenticatedAdmin, rawId: unknown) {
    assertVerifiedAdmin(admin);
    const id = PositiveIntIdSchema.parse(rawId);
    return await SkillRepository.getByIdWithTools(id);
  }

  static async saveCategory(
    admin: AuthenticatedAdmin,
    formData: FormData,
    rawId?: unknown,
  ): Promise<CrudActionResult> {
    assertVerifiedAdmin(admin);
    const parsed = SkillCategorySchema.safeParse({
      slug: formData.get("slug"),
      title: formData.get("title"),
      desc: formData.get("desc"),
      icon: formData.get("icon"),
      order: formData.get("order") || 0,
    });
    if (!parsed.success) {
      return firstValidationError(
        parsed.error.issues,
        "Données de compétence invalides.",
      );
    }

    if (rawId !== undefined && rawId !== null) {
      const id = PositiveIntIdSchema.parse(rawId);
      await SkillRepository.updateCategory(id, parsed.data);
    } else {
      await SkillRepository.createCategory(parsed.data);
    }
    return { success: true };
  }

  static async deleteCategory(
    admin: AuthenticatedAdmin,
    rawId: unknown,
  ): Promise<CrudActionResult> {
    assertVerifiedAdmin(admin);
    const id = PositiveIntIdSchema.parse(rawId);
    await SkillRepository.deleteCategory(id);
    return { success: true };
  }

  static async saveTool(
    admin: AuthenticatedAdmin,
    formData: FormData,
    rawId?: unknown,
  ): Promise<CrudActionResult> {
    assertVerifiedAdmin(admin);
    const parsed = SkillToolSchema.safeParse({
      name: formData.get("name"),
      iconPath: formData.get("iconPath"),
      order: formData.get("order") || 0,
      skillCategoryId: formData.get("skillCategoryId"),
    });
    if (!parsed.success) {
      return firstValidationError(
        parsed.error.issues,
        "Données de l'outil invalides.",
      );
    }

    if (rawId !== undefined && rawId !== null) {
      const id = PositiveIntIdSchema.parse(rawId);
      await SkillRepository.updateTool(id, parsed.data);
    } else {
      await SkillRepository.createTool(parsed.data);
    }
    return { success: true };
  }

  static async deleteTool(
    admin: AuthenticatedAdmin,
    rawId: unknown,
  ): Promise<CrudActionResult> {
    assertVerifiedAdmin(admin);
    const id = PositiveIntIdSchema.parse(rawId);
    await SkillRepository.deleteTool(id);
    return { success: true };
  }
}

// ==========================================
// WORK PROCESS SERVICE
// ==========================================

export class AdminWorkProcessService {
  static async list(admin: AuthenticatedAdmin) {
    assertVerifiedAdmin(admin);
    return await WorkProcessRepository.getAll();
  }

  static async getById(admin: AuthenticatedAdmin, rawId: unknown) {
    assertVerifiedAdmin(admin);
    const id = PositiveIntIdSchema.parse(rawId);
    return await WorkProcessRepository.getById(id);
  }

  static async save(
    admin: AuthenticatedAdmin,
    formData: FormData,
    rawId?: unknown,
  ): Promise<CrudActionResult> {
    assertVerifiedAdmin(admin);
    const parsed = WorkProcessStepSchema.safeParse({
      num: formData.get("num"),
      title: formData.get("title"),
      description: formData.get("description"),
      aiTag: formData.get("aiTag"),
      aiText: formData.get("aiText"),
      order: formData.get("order") || 0,
    });
    if (!parsed.success) {
      return firstValidationError(
        parsed.error.issues,
        "Données de l'étape invalides.",
      );
    }

    if (rawId !== undefined && rawId !== null) {
      const id = PositiveIntIdSchema.parse(rawId);
      await WorkProcessRepository.update(id, parsed.data);
    } else {
      await WorkProcessRepository.create(parsed.data);
    }
    return { success: true };
  }

  static async delete(
    admin: AuthenticatedAdmin,
    rawId: unknown,
  ): Promise<CrudActionResult> {
    assertVerifiedAdmin(admin);
    const id = PositiveIntIdSchema.parse(rawId);
    await WorkProcessRepository.delete(id);
    return { success: true };
  }
}

// ==========================================
// FAQ SERVICE
// ==========================================

export class AdminFaqService {
  static async list(admin: AuthenticatedAdmin) {
    assertVerifiedAdmin(admin);
    return await FaqRepository.getAll();
  }

  static async getById(admin: AuthenticatedAdmin, rawId: unknown) {
    assertVerifiedAdmin(admin);
    const id = PositiveIntIdSchema.parse(rawId);
    return await FaqRepository.getById(id);
  }

  static async save(
    admin: AuthenticatedAdmin,
    formData: FormData,
    rawId?: unknown,
  ): Promise<CrudActionResult> {
    assertVerifiedAdmin(admin);
    const parsed = FaqItemSchema.safeParse({
      kicker: formData.get("kicker"),
      title: formData.get("title"),
      answer: formData.get("answer"),
      order: formData.get("order") || 0,
    });
    if (!parsed.success) {
      return firstValidationError(
        parsed.error.issues,
        "Données de la question invalides.",
      );
    }

    if (rawId !== undefined && rawId !== null) {
      const id = PositiveIntIdSchema.parse(rawId);
      await FaqRepository.update(id, parsed.data);
    } else {
      await FaqRepository.create(parsed.data);
    }
    return { success: true };
  }

  static async delete(
    admin: AuthenticatedAdmin,
    rawId: unknown,
  ): Promise<CrudActionResult> {
    assertVerifiedAdmin(admin);
    const id = PositiveIntIdSchema.parse(rawId);
    await FaqRepository.delete(id);
    return { success: true };
  }
}

// ==========================================
// BRAND (CLIVER) SERVICE
// ==========================================

export class AdminBrandService {
  static async listProducts(admin: AuthenticatedAdmin) {
    assertVerifiedAdmin(admin);
    return await BrandRepository.getProducts();
  }

  static async getProductById(admin: AuthenticatedAdmin, rawId: unknown) {
    assertVerifiedAdmin(admin);
    const id = PositiveIntIdSchema.parse(rawId);
    return await BrandRepository.getProductById(id);
  }

  static async saveProduct(
    admin: AuthenticatedAdmin,
    formData: FormData,
    rawId?: unknown,
  ): Promise<CrudActionResult> {
    assertVerifiedAdmin(admin);
    const rawFeatured = formData.get("isFeatured");
    const isFeatured =
      rawFeatured === "true" || rawFeatured === "on" || rawFeatured === "1";

    const parsed = BrandProductSchema.safeParse({
      name: formData.get("name"),
      collection: formData.get("collection"),
      productImg: formData.get("productImg"),
      posterImg: formData.get("posterImg"),
      videoUrl: formData.get("videoUrl"),
      desc: formData.get("desc"),
      isFeatured,
      order: formData.get("order") || 0,
    });
    if (!parsed.success) {
      return firstValidationError(
        parsed.error.issues,
        "Données du produit invalides.",
      );
    }

    if (rawId !== undefined && rawId !== null) {
      const id = PositiveIntIdSchema.parse(rawId);
      await BrandRepository.updateProduct(id, parsed.data);
    } else {
      await BrandRepository.createProduct(parsed.data);
    }
    return { success: true };
  }

  static async deleteProduct(
    admin: AuthenticatedAdmin,
    rawId: unknown,
  ): Promise<CrudActionResult> {
    assertVerifiedAdmin(admin);
    const id = PositiveIntIdSchema.parse(rawId);
    await BrandRepository.deleteProduct(id);
    return { success: true };
  }
}

// ==========================================
// CONTACT & SOCIAL SERVICE
// ==========================================

export class AdminContactService {
  static async getSettings(admin: AuthenticatedAdmin) {
    assertVerifiedAdmin(admin);
    return await ContactRepository.getSettings();
  }

  static async saveSettings(
    admin: AuthenticatedAdmin,
    formData: FormData,
  ): Promise<CrudActionResult> {
    assertVerifiedAdmin(admin);
    const parsed = ContactSettingsSchema.safeParse({
      intro: formData.get("intro"),
      email: formData.get("email"),
      city: formData.get("city"),
      region: formData.get("region"),
      responseDelay: formData.get("responseDelay"),
    });
    if (!parsed.success) {
      return firstValidationError(
        parsed.error.issues,
        "Coordonnées de contact invalides.",
      );
    }

    await ContactRepository.upsertSettings(parsed.data);
    return { success: true };
  }

  static async listSocialLinks(admin: AuthenticatedAdmin) {
    assertVerifiedAdmin(admin);
    return await ContactRepository.getSocialLinks();
  }

  static async saveSocialLink(
    admin: AuthenticatedAdmin,
    formData: FormData,
    rawId?: unknown,
  ): Promise<CrudActionResult> {
    assertVerifiedAdmin(admin);
    const parsed = SocialLinkSchema.safeParse({
      label: formData.get("label"),
      url: formData.get("url"),
      icon: formData.get("icon"),
      placement: formData.get("placement"),
      order: formData.get("order") || 0,
    });
    if (!parsed.success) {
      return firstValidationError(
        parsed.error.issues,
        "Données du réseau social invalides.",
      );
    }

    if (rawId !== undefined && rawId !== null) {
      const id = PositiveIntIdSchema.parse(rawId);
      await ContactRepository.updateSocialLink(id, parsed.data);
    } else {
      await ContactRepository.createSocialLink(parsed.data);
    }
    return { success: true };
  }

  static async deleteSocialLink(
    admin: AuthenticatedAdmin,
    rawId: unknown,
  ): Promise<CrudActionResult> {
    assertVerifiedAdmin(admin);
    const id = PositiveIntIdSchema.parse(rawId);
    await ContactRepository.deleteSocialLink(id);
    return { success: true };
  }

  static async reorderSocialLinks(
    admin: AuthenticatedAdmin,
    rawIds: unknown,
  ): Promise<CrudActionResult> {
    assertVerifiedAdmin(admin);
    const parsed = z.array(PositiveIntIdSchema).min(1).safeParse(rawIds);
    if (!parsed.success) {
      return { success: false, error: "Ordre invalide." };
    }
    await ContactRepository.reorderSocialLinks(parsed.data);
    return { success: true };
  }

  static async listReasons(admin: AuthenticatedAdmin) {
    assertVerifiedAdmin(admin);
    return await ContactRepository.getReasons();
  }

  static async saveReason(
    admin: AuthenticatedAdmin,
    formData: FormData,
    rawId?: unknown,
  ): Promise<CrudActionResult> {
    assertVerifiedAdmin(admin);
    const parsed = ContactReasonSchema.safeParse({
      value: formData.get("value"),
      label: formData.get("label"),
      order: formData.get("order") || 0,
    });
    if (!parsed.success) {
      return firstValidationError(
        parsed.error.issues,
        "Données du motif invalides.",
      );
    }

    if (rawId !== undefined && rawId !== null) {
      const id = PositiveIntIdSchema.parse(rawId);
      await ContactRepository.updateReason(id, parsed.data);
    } else {
      await ContactRepository.createReason(parsed.data);
    }
    return { success: true };
  }

  static async deleteReason(
    admin: AuthenticatedAdmin,
    rawId: unknown,
  ): Promise<CrudActionResult> {
    assertVerifiedAdmin(admin);
    const id = PositiveIntIdSchema.parse(rawId);
    await ContactRepository.deleteReason(id);
    return { success: true };
  }

  static async reorderReasons(
    admin: AuthenticatedAdmin,
    rawIds: unknown,
  ): Promise<CrudActionResult> {
    assertVerifiedAdmin(admin);
    const parsed = z.array(PositiveIntIdSchema).min(1).safeParse(rawIds);
    if (!parsed.success) {
      return { success: false, error: "Ordre invalide." };
    }
    await ContactRepository.reorderReasons(parsed.data);
    return { success: true };
  }
}

// ==========================================
// LEGAL PAGES SERVICE
// ==========================================

export class AdminLegalService {
  static async list(admin: AuthenticatedAdmin) {
    assertVerifiedAdmin(admin);
    return await LegalRepository.getAll();
  }

  static async save(
    admin: AuthenticatedAdmin,
    formData: FormData,
  ): Promise<CrudActionResult> {
    assertVerifiedAdmin(admin);
    const parsed = LegalPageSchema.safeParse({
      slug: formData.get("slug"),
      title: formData.get("title"),
      content: formData.get("content"),
    });
    if (!parsed.success) {
      return firstValidationError(
        parsed.error.issues,
        "Données de la page légale invalides.",
      );
    }

    await LegalRepository.upsertBySlug(parsed.data);
    return { success: true };
  }
}
