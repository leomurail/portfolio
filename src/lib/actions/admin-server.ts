"use server";

import { revalidatePath } from "next/cache";
import { requireAuth } from "./auth";
import { z } from "zod";
import { CategoryRepository } from "@/repositories/category.repository";
import { TagRepository } from "@/repositories/tag.repository";
import { ThumbnailRepository } from "@/repositories/thumbnail.repository";
import { ProjectRepository } from "@/repositories/project.repository";

// SCHEMAS
const CategorySchema = z.object({
  name: z.string().min(1),
  slug: z.string().min(1),
  color: z.string().min(1),
});

const TagSchema = z.object({
  name: z.string().min(1),
  slug: z.string().min(1),
});

const ThumbnailSchema = z.object({
  path: z.string().min(1),
  alt: z.string().min(1),
  width: z.coerce.number().min(1),
  height: z.coerce.number().min(1),
});

const ProjectSchema = z.object({
  name: z.string().min(1),
  slug: z.string().min(1),
  url: z.string(),
  desc: z.string(),
  category_id: z.coerce.number().min(1),
  thumbnail_id: z.coerce.number().min(1),
});

// CATEGORY ACTIONS
export async function categoryGetAll() {
  return await CategoryRepository.getAll();
}

export async function categoryGetById(id: number) {
  return await CategoryRepository.getById(id);
}

export async function categoryDelete(id: number) {
  try {
    await requireAuth();
    await CategoryRepository.delete(id);
    revalidatePath("/admin/categories");
    return { success: true };
  } catch {
    return {
      success: false,
      error: "Erreur, la catégorie est peut-être liée à un projet.",
    };
  }
}

export async function categorySave(formData: FormData, id?: number) {
  try {
    await requireAuth();
    const parsed = CategorySchema.parse({
      name: formData.get("name"),
      slug: formData.get("slug"),
      color: formData.get("color"),
    });

    if (id) {
      await CategoryRepository.update(id, parsed);
    } else {
      await CategoryRepository.create(parsed);
    }
    revalidatePath("/admin/categories");
    return { success: true };
  } catch {
    return { success: false, error: "Erreur lors de la sauvegarde." };
  }
}

// TAG ACTIONS
export async function tagGetAll() {
  return await TagRepository.getAll();
}

export async function tagGetById(id: number) {
  return await TagRepository.getById(id);
}

export async function tagDelete(id: number) {
  try {
    await requireAuth();
    await TagRepository.delete(id);
    revalidatePath("/admin/tags");
    return { success: true };
  } catch {
    return {
      success: false,
      error: "Erreur, le tag est peut-être lié à un projet.",
    };
  }
}

export async function tagSave(formData: FormData, id?: number) {
  try {
    await requireAuth();
    const parsed = TagSchema.parse({
      name: formData.get("name"),
      slug: formData.get("slug"),
    });

    if (id) {
      await TagRepository.update(id, parsed);
    } else {
      await TagRepository.create(parsed);
    }
    revalidatePath("/admin/tags");
    return { success: true };
  } catch {
    return { success: false, error: "Erreur lors de la sauvegarde." };
  }
}

// THUMBNAIL ACTIONS
export async function thumbnailGetAll() {
  return await ThumbnailRepository.getAll();
}

export async function thumbnailGetById(id: number) {
  return await ThumbnailRepository.getById(id);
}

export async function thumbnailDelete(id: number) {
  try {
    await requireAuth();
    await ThumbnailRepository.delete(id);
    revalidatePath("/admin/thumbnails");
    return { success: true };
  } catch {
    return {
      success: false,
      error: "Erreur, la miniature est liée à un projet.",
    };
  }
}

export async function thumbnailSave(formData: FormData, id?: number) {
  try {
    await requireAuth();
    const parsed = ThumbnailSchema.parse({
      path: formData.get("path"),
      alt: formData.get("alt"),
      width: formData.get("width"),
      height: formData.get("height"),
    });

    if (id) {
      await ThumbnailRepository.update(id, parsed);
    } else {
      await ThumbnailRepository.create(parsed);
    }
    revalidatePath("/admin/thumbnails");
    return { success: true };
  } catch {
    return { success: false, error: "Erreur lors de la sauvegarde." };
  }
}

// PROJECT ACTIONS
export async function projectGetAll() {
  return await ProjectRepository.getAll();
}

export async function projectGetById(id: number) {
  return await ProjectRepository.getById(id);
}

export async function projectSave(formData: FormData, id?: number) {
  try {
    await requireAuth();
    const parsed = ProjectSchema.parse({
      name: formData.get("name"),
      slug: formData.get("slug"),
      url: formData.get("url"),
      desc: formData.get("desc"),
      category_id: formData.get("category_id"),
      thumbnail_id: formData.get("thumbnail_id"),
    });

    const tags = formData.getAll("tags") as string[];
    const tagIds = tags.map((t) => parseInt(t)).filter((t) => !isNaN(t));

    if (id) {
      await ProjectRepository.update(id, parsed, tagIds);
    } else {
      await ProjectRepository.create(parsed, tagIds);
    }

    revalidatePath("/admin/projects");
    return { success: true };
  } catch (error) {
    console.error(error);
    return { success: false, error: "Erreur lors de la sauvegarde." };
  }
}

export async function projectDelete(id: number) {
  try {
    await requireAuth();
    await ProjectRepository.delete(id);
    revalidatePath("/admin/projects");
    return { success: true };
  } catch (error) {
    console.error(error);
    return { success: false, error: "Erreur lors de la suppression." };
  }
}
