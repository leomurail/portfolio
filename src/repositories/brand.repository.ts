import "server-only";
import { prisma } from "@/lib/prisma";

export interface BrandProductInput {
  name: string;
  collection: string;
  productImg: string;
  posterImg: string;
  videoUrl: string;
  desc: string;
  isFeatured: boolean;
  order: number;
}

export class BrandRepository {
  static async getProducts() {
    return await prisma.brandProduct.findMany({
      orderBy: [{ order: "asc" }, { id: "asc" }],
    });
  }

  static async getFeaturedProducts() {
    return await prisma.brandProduct.findMany({
      where: { isFeatured: true },
      orderBy: [{ order: "asc" }, { id: "asc" }],
      take: 2,
    });
  }

  static async getProductById(id: number) {
    return await prisma.brandProduct.findUnique({ where: { id } });
  }

  static async createProduct(data: BrandProductInput) {
    return await prisma.brandProduct.create({ data });
  }

  static async updateProduct(id: number, data: BrandProductInput) {
    return await prisma.brandProduct.update({ where: { id }, data });
  }

  static async deleteProduct(id: number) {
    return await prisma.brandProduct.delete({ where: { id } });
  }
}
