import "server-only";
import { prisma } from "@/lib/prisma";

export class AdminAlreadyInitializedError extends Error {
  constructor() {
    super("Un compte administrateur existe déjà.");
    this.name = "AdminAlreadyInitializedError";
  }
}

export interface AdminUserRecord {
  id: number;
  username: string;
  password_hash: string;
  role: string;
  token_version: number;
  failed_attempts: number;
  locked_until: Date | null;
  singleton_key: string | null;
  created_at: Date;
  updated_at: Date;
}

const INITIAL_ADMIN_SINGLETON_KEY = "primary_admin";

export class AdminUserRepository {
  static async count(): Promise<number> {
    return await prisma.adminUsers.count();
  }

  static async findById(id: number): Promise<AdminUserRecord | null> {
    return await prisma.adminUsers.findUnique({
      where: { id },
    });
  }

  static async findByUsername(username: string): Promise<AdminUserRecord | null> {
    const normalized = username.trim().toLowerCase();
    return await prisma.adminUsers.findUnique({
      where: { username: normalized },
    });
  }

  /**
   * Atomically creates the single initial admin user.
   * Protected by BOTH a transaction count check AND a database-level UNIQUE constraint on singleton_key,
   * making it impossible to create a second initial admin via race conditions or direct requests.
   */
  static async createInitialAdmin(
    username: string,
    passwordHash: string,
  ): Promise<AdminUserRecord> {
    const normalized = username.trim().toLowerCase();

    try {
      return await prisma.$transaction(async (tx) => {
        const existingCount = await tx.adminUsers.count();
        if (existingCount > 0) {
          throw new AdminAlreadyInitializedError();
        }

        return await tx.adminUsers.create({
          data: {
            username: normalized,
            password_hash: passwordHash,
            role: "admin",
            token_version: 1,
            failed_attempts: 0,
            locked_until: null,
            singleton_key: INITIAL_ADMIN_SINGLETON_KEY,
          },
        });
      });
    } catch (err) {
      if (err instanceof AdminAlreadyInitializedError) {
        throw err;
      }
      const code =
        err && typeof err === "object" && "code" in err
          ? (err as { code?: string }).code
          : undefined;
      const message = err instanceof Error ? err.message : "";
      if (code === "P2002" || message.includes("Unique constraint")) {
        throw new AdminAlreadyInitializedError();
      }
      throw err;
    }
  }

  static async recordFailedAttempt(
    id: number,
    failedAttempts: number,
    lockedUntil: Date | null,
  ): Promise<void> {
    await prisma.adminUsers.update({
      where: { id },
      data: {
        failed_attempts: failedAttempts,
        locked_until: lockedUntil,
      },
    });
  }

  static async resetFailedAttempts(id: number): Promise<void> {
    await prisma.adminUsers.update({
      where: { id },
      data: {
        failed_attempts: 0,
        locked_until: null,
      },
    });
  }

  static async incrementTokenVersion(id: number): Promise<void> {
    await prisma.adminUsers.update({
      where: { id },
      data: {
        token_version: { increment: 1 },
      },
    });
  }
}
