import "server-only";
import { prisma } from "@/lib/prisma";

export interface SkillCategoryInput {
  slug: string;
  title: string;
  desc: string;
  icon: string;
  order: number;
}

export interface SkillToolInput {
  name: string;
  iconPath: string;
  order: number;
  skillCategoryId: number;
}

export class SkillRepository {
  static async getAllWithTools() {
    return await prisma.skillCategory.findMany({
      orderBy: [{ order: "asc" }, { id: "asc" }],
      include: {
        tools: {
          orderBy: [{ order: "asc" }, { id: "asc" }],
        },
      },
    });
  }

  static async getByIdWithTools(id: number) {
    return await prisma.skillCategory.findUnique({
      where: { id },
      include: {
        tools: {
          orderBy: [{ order: "asc" }, { id: "asc" }],
        },
      },
    });
  }

  static async createCategory(data: SkillCategoryInput) {
    return await prisma.skillCategory.create({ data });
  }

  static async updateCategory(id: number, data: SkillCategoryInput) {
    return await prisma.skillCategory.update({ where: { id }, data });
  }

  static async deleteCategory(id: number) {
    return await prisma.skillCategory.delete({ where: { id } });
  }

  static async createTool(data: SkillToolInput) {
    return await prisma.skillTool.create({ data });
  }

  static async updateTool(id: number, data: SkillToolInput) {
    return await prisma.skillTool.update({ where: { id }, data });
  }

  static async deleteTool(id: number) {
    return await prisma.skillTool.delete({ where: { id } });
  }
}
