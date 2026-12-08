import "server-only";
import { prisma } from "@/lib/prisma";

export interface ContactSettingsInput {
  intro: string;
  email: string;
  city: string;
  region: string;
  responseDelay: string;
}

export interface SocialLinkInput {
  label: string;
  url: string;
  icon: string;
  placement: "personal" | "brand";
  order: number;
}

export interface ContactReasonInput {
  value: string;
  label: string;
  order: number;
}

export class ContactRepository {
  static async getSettings() {
    return await prisma.contactSettings.findUnique({ where: { id: 1 } });
  }

  static async upsertSettings(data: ContactSettingsInput) {
    return await prisma.contactSettings.upsert({
      where: { id: 1 },
      update: data,
      create: { id: 1, ...data },
    });
  }

  static async getSocialLinks(placement?: "personal" | "brand") {
    return await prisma.socialLink.findMany({
      where: placement ? { placement } : undefined,
      orderBy: [{ order: "asc" }, { id: "asc" }],
    });
  }

  static async getSocialLinkById(id: number) {
    return await prisma.socialLink.findUnique({ where: { id } });
  }

  static async createSocialLink(data: SocialLinkInput) {
    return await prisma.socialLink.create({ data });
  }

  static async updateSocialLink(id: number, data: SocialLinkInput) {
    return await prisma.socialLink.update({ where: { id }, data });
  }

  static async deleteSocialLink(id: number) {
    return await prisma.socialLink.delete({ where: { id } });
  }

  static async reorderSocialLinks(orderedIds: number[]) {
    return await prisma.$transaction(
      orderedIds.map((id, index) =>
        prisma.socialLink.update({
          where: { id },
          data: { order: index },
        }),
      ),
    );
  }

  static async getReasons() {
    return await prisma.contactReason.findMany({
      orderBy: [{ order: "asc" }, { id: "asc" }],
    });
  }

  static async getReasonById(id: number) {
    return await prisma.contactReason.findUnique({ where: { id } });
  }

  static async createReason(data: ContactReasonInput) {
    return await prisma.contactReason.create({ data });
  }

  static async updateReason(id: number, data: ContactReasonInput) {
    return await prisma.contactReason.update({ where: { id }, data });
  }

  static async deleteReason(id: number) {
    return await prisma.contactReason.delete({ where: { id } });
  }

  static async reorderReasons(orderedIds: number[]) {
    return await prisma.$transaction(
      orderedIds.map((id, index) =>
        prisma.contactReason.update({
          where: { id },
          data: { order: index },
        }),
      ),
    );
  }
}
