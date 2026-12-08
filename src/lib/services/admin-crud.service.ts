import "server-only";
import { CategoryRepository } from "@/repositories/category.repository";
import { TagRepository } from "@/repositories/tag.repository";
import { ThumbnailRepository } from "@/repositories/thumbnail.repository";
import { ProjectRepository } from "@/repositories/project.repository";
import type { AuthenticatedAdmin } from "@/lib/security/session";
import {
  CategorySchema,
  PositiveIntIdSchema,
  ProjectSchema,
  TagIdsSchema,
  TagSchema,
  ThumbnailSchema,
} from "@/lib/security/validation";
import { sanitizeProjectHtml } from "@/lib/security/html-sanitizer";

export interface CrudActionResult {
  success: boolean;
  error?: string;
  unauthorized?: boolean;
}

function assertVerifiedAdmin(admin: AuthenticatedAdmin): void {
  if (!admin || !Number.isInteger(admin.id) || admin.role !== "admin") {
    throw new Error("Unauthorized");
  }
}

// ==========================================
// CATEGORIES SERVICE (SERVER-ONLY)
// ==========================================

export class AdminCategoryService {
  static async list(admin: AuthenticatedAdmin) {
    assertVerifiedAdmin(admin);
    return await CategoryRepository.getAll();
  }

  static async getById(admin: AuthenticatedAdmin, rawId: unknown) {
    assertVerifiedAdmin(admin);
    const id = PositiveIntIdSchema.parse(rawId);
    return await CategoryRepository.getById(id);
  }

  static async save(
    admin: AuthenticatedAdmin,
    formData: FormData,
    rawId?: unknown,
  ): Promise<CrudActionResult> {
    assertVerifiedAdmin(admin);
    const parsed = CategorySchema.safeParse({
      name: formData.get("name"),
      slug: formData.get("slug"),
      color: formData.get("color"),
      icon: formData.get("icon"),
    });

    if (!parsed.success) {
      return {
        success: false,
        error: parsed.error.issues[0]?.message || "Données de catégorie invalides.",
      };
    }

    if (rawId !== undefined && rawId !== null) {
      const id = PositiveIntIdSchema.parse(rawId);
      await CategoryRepository.update(id, parsed.data);
    } else {
      await CategoryRepository.create(parsed.data);
    }

    return { success: true };
  }

  static async delete(
    admin: AuthenticatedAdmin,
    rawId: unknown,
  ): Promise<CrudActionResult> {
    assertVerifiedAdmin(admin);
    const id = PositiveIntIdSchema.parse(rawId);
    await CategoryRepository.delete(id);
    return { success: true };
  }
}

// ==========================================
// TAGS SERVICE (SERVER-ONLY)
// ==========================================

export class AdminTagService {
  static async list(admin: AuthenticatedAdmin) {
    assertVerifiedAdmin(admin);
    return await TagRepository.getAll();
  }

  static async getById(admin: AuthenticatedAdmin, rawId: unknown) {
    assertVerifiedAdmin(admin);
    const id = PositiveIntIdSchema.parse(rawId);
    return await TagRepository.getById(id);
  }

  static async save(
    admin: AuthenticatedAdmin,
    formData: FormData,
    rawId?: unknown,
  ): Promise<CrudActionResult> {
    assertVerifiedAdmin(admin);
    const parsed = TagSchema.safeParse({
      name: formData.get("name"),
      slug: formData.get("slug"),
    });

    if (!parsed.success) {
      return {
        success: false,
        error: parsed.error.issues[0]?.message || "Données de tag invalides.",
      };
    }

    if (rawId !== undefined && rawId !== null) {
      const id = PositiveIntIdSchema.parse(rawId);
      await TagRepository.update(id, parsed.data);
    } else {
      await TagRepository.create(parsed.data);
    }

    return { success: true };
  }

  static async delete(
    admin: AuthenticatedAdmin,
    rawId: unknown,
  ): Promise<CrudActionResult> {
    assertVerifiedAdmin(admin);
    const id = PositiveIntIdSchema.parse(rawId);
    await TagRepository.delete(id);
    return { success: true };
  }
}

// ==========================================
// THUMBNAILS SERVICE (SERVER-ONLY)
// ==========================================

export class AdminThumbnailService {
  static async list(admin: AuthenticatedAdmin) {
    assertVerifiedAdmin(admin);
    return await ThumbnailRepository.getAll();
  }

  static async getById(admin: AuthenticatedAdmin, rawId: unknown) {
    assertVerifiedAdmin(admin);
    const id = PositiveIntIdSchema.parse(rawId);
    return await ThumbnailRepository.getById(id);
  }

  static async save(
    admin: AuthenticatedAdmin,
    formData: FormData,
    rawId?: unknown,
  ): Promise<CrudActionResult> {
    assertVerifiedAdmin(admin);
    const parsed = ThumbnailSchema.safeParse({
      path: formData.get("path"),
      alt: formData.get("alt"),
      width: formData.get("width"),
      height: formData.get("height"),
    });

    if (!parsed.success) {
      return {
        success: false,
        error: parsed.error.issues[0]?.message || "Données de miniature invalides.",
      };
    }

    if (rawId !== undefined && rawId !== null) {
      const id = PositiveIntIdSchema.parse(rawId);
      await ThumbnailRepository.update(id, parsed.data);
    } else {
      await ThumbnailRepository.create(parsed.data);
    }

    return { success: true };
  }

  static async delete(
    admin: AuthenticatedAdmin,
    rawId: unknown,
  ): Promise<CrudActionResult> {
    assertVerifiedAdmin(admin);
    const id = PositiveIntIdSchema.parse(rawId);
    await ThumbnailRepository.delete(id);
    return { success: true };
  }
}

// ==========================================
// PROJECTS SERVICE (SERVER-ONLY)
// ==========================================

export class AdminProjectService {
  static async list(admin: AuthenticatedAdmin) {
    assertVerifiedAdmin(admin);
    return await ProjectRepository.getAll();
  }

  static async getById(admin: AuthenticatedAdmin, rawId: unknown) {
    assertVerifiedAdmin(admin);
    const id = PositiveIntIdSchema.parse(rawId);
    return await ProjectRepository.getById(id);
  }

  static async save(
    admin: AuthenticatedAdmin,
    formData: FormData,
    rawId?: unknown,
  ): Promise<CrudActionResult> {
    assertVerifiedAdmin(admin);
    const parsed = ProjectSchema.safeParse({
      name: formData.get("name"),
      slug: formData.get("slug"),
      url: formData.get("url"),
      desc: formData.get("desc") ?? "",
      content: formData.get("content") ?? "",
      category_id: formData.get("category_id"),
      thumbnail_id: formData.get("thumbnail_id"),
    });

    if (!parsed.success) {
      return {
        success: false,
        error: parsed.error.issues[0]?.message || "Données du projet invalides.",
      };
    }

    const sanitizedData = {
      ...parsed.data,
      content: sanitizeProjectHtml(parsed.data.content),
    };

    const rawTags = formData.getAll("tags");
    const parsedTagIds = TagIdsSchema.safeParse(rawTags);
    if (!parsedTagIds.success) {
      return {
        success: false,
        error: "Identifiants de tags invalides.",
      };
    }

    const uniqueTagIds = Array.from(new Set(parsedTagIds.data));

    if (rawId !== undefined && rawId !== null) {
      const id = PositiveIntIdSchema.parse(rawId);
      await ProjectRepository.update(id, sanitizedData, uniqueTagIds);
    } else {
      await ProjectRepository.create(sanitizedData, uniqueTagIds);
    }

    return { success: true };
  }

  static async delete(
    admin: AuthenticatedAdmin,
    rawId: unknown,
  ): Promise<CrudActionResult> {
    assertVerifiedAdmin(admin);
    const id = PositiveIntIdSchema.parse(rawId);
    await ProjectRepository.delete(id);
    return { success: true };
  }
}
