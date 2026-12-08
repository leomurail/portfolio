import "server-only";
import { prisma } from "@/lib/prisma";

export interface FaqItemInput {
  kicker: string;
  title: string;
  answer: string;
  order: number;
}

export class FaqRepository {
  static async getAll() {
    return await prisma.faqItem.findMany({
      orderBy: [{ order: "asc" }, { id: "asc" }],
    });
  }

  static async getById(id: number) {
    return await prisma.faqItem.findUnique({ where: { id } });
  }

  static async create(data: FaqItemInput) {
    return await prisma.faqItem.create({ data });
  }

  static async update(id: number, data: FaqItemInput) {
    return await prisma.faqItem.update({ where: { id }, data });
  }

  static async delete(id: number) {
    return await prisma.faqItem.delete({ where: { id } });
  }
}
