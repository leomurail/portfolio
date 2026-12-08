import "server-only";
import { prisma } from "@/lib/prisma";

export interface LegalPageInput {
  slug: "mentions-legales" | "politique-de-confidentialite";
  title: string;
  content: string;
}

export class LegalRepository {
  static async getAll() {
    return await prisma.legalPage.findMany({
      orderBy: { id: "asc" },
    });
  }

  static async getBySlug(slug: string) {
    return await prisma.legalPage.findUnique({ where: { slug } });
  }

  static async upsertBySlug(data: LegalPageInput) {
    return await prisma.legalPage.upsert({
      where: { slug: data.slug },
      update: { title: data.title, content: data.content },
      create: data,
    });
  }
}
