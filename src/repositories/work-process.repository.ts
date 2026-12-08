import "server-only";
import { prisma } from "@/lib/prisma";

export interface WorkProcessStepInput {
  num: string;
  title: string;
  description: string;
  aiTag: string;
  aiText: string;
  order: number;
}

export class WorkProcessRepository {
  static async getAll() {
    return await prisma.workProcessStep.findMany({
      orderBy: [{ order: "asc" }, { id: "asc" }],
    });
  }

  static async getById(id: number) {
    return await prisma.workProcessStep.findUnique({ where: { id } });
  }

  static async create(data: WorkProcessStepInput) {
    return await prisma.workProcessStep.create({ data });
  }

  static async update(id: number, data: WorkProcessStepInput) {
    return await prisma.workProcessStep.update({ where: { id }, data });
  }

  static async delete(id: number) {
    return await prisma.workProcessStep.delete({ where: { id } });
  }
}
