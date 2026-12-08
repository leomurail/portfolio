import "server-only";
import { prisma } from "@/lib/prisma";

export interface JourneyStepInput {
  period: string;
  date: string;
  title: string;
  desc: string;
  order: number;
}

export class JourneyRepository {
  static async getAll() {
    return await prisma.journeyStep.findMany({
      orderBy: [{ order: "asc" }, { id: "asc" }],
    });
  }

  static async getById(id: number) {
    return await prisma.journeyStep.findUnique({ where: { id } });
  }

  static async create(data: JourneyStepInput) {
    return await prisma.journeyStep.create({ data });
  }

  static async update(id: number, data: JourneyStepInput) {
    return await prisma.journeyStep.update({ where: { id }, data });
  }

  static async delete(id: number) {
    return await prisma.journeyStep.delete({ where: { id } });
  }
}
