import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

let loggedMockNotice = false;
let dbOffline = false;

function logMockNotice() {
  if (!loggedMockNotice) {
    loggedMockNotice = true;
    console.info("[AI Studio] Database not connected — using in-memory mock");
  }
}

function createMockPrisma(): PrismaClient {
  logMockNotice();
  const noOp = {
    findMany: async () => [],
    findFirst: async () => null,
    findUnique: async () => null,
    create: async (d?: { data?: Record<string, unknown> }) => d?.data ?? {},
    createMany: async () => ({ count: 0 }),
    update: async (d?: { data?: Record<string, unknown> }) => d?.data ?? {},
    delete: async () => ({}),
    deleteMany: async () => ({ count: 0 }),
    count: async () => 0,
  };
  const mockProxy: unknown = new Proxy(
    {},
    {
      get: (_, prop) => {
        if (prop === "$transaction") {
          return async (
            arg: ((tx: unknown) => Promise<unknown>) | Promise<unknown>[],
          ) => {
            if (typeof arg === "function") {
              return arg(mockProxy);
            }
            return Promise.all(arg);
          };
        }
        if (prop === "$connect" || prop === "$disconnect") {
          return async () => {};
        }
        return noOp;
      },
    },
  );
  return mockProxy as PrismaClient;
}

function createResilientPrisma(): PrismaClient {
  if (!process.env.DATABASE_URL) {
    dbOffline = true;
    return createMockPrisma();
  }

  let client: PrismaClient;
  try {
    client = globalForPrisma.prisma ?? new PrismaClient();
    if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = client;
  } catch {
    dbOffline = true;
    return createMockPrisma();
  }

  const fallback = createMockPrisma();

  return new Proxy(client, {
    get(target, prop, receiver) {
      if (dbOffline) {
        return Reflect.get(fallback, prop);
      }

      const value = Reflect.get(target, prop, receiver);
      if (typeof prop === "string" && prop.startsWith("$")) {
        if (typeof value === "function") {
          return async (...args: unknown[]) => {
            if (dbOffline) {
              const fbVal = Reflect.get(fallback, prop);
              return typeof fbVal === "function" ? fbVal(...args) : null;
            }
            try {
              return await value.apply(target, args);
            } catch {
              dbOffline = true;
              logMockNotice();
              const fbVal = Reflect.get(fallback, prop);
              return typeof fbVal === "function" ? fbVal(...args) : null;
            }
          };
        }
        return value;
      }

      if (value && typeof value === "object") {
        return new Proxy(value, {
          get(modelTarget, methodName, modelReceiver) {
            const method = Reflect.get(modelTarget, methodName, modelReceiver);
            if (typeof method !== "function") return method;
            return async (...args: unknown[]) => {
              if (dbOffline) {
                const fbModel = Reflect.get(fallback, prop) as Record<
                  string | symbol,
                  (...a: unknown[]) => unknown
                >;
                const fbMethod = fbModel?.[methodName];
                return typeof fbMethod === "function" ? fbMethod(...args) : null;
              }
              try {
                return await method.apply(modelTarget, args);
              } catch {
                dbOffline = true;
                logMockNotice();
                const fbModel = Reflect.get(fallback, prop) as Record<
                  string | symbol,
                  (...a: unknown[]) => unknown
                >;
                const fbMethod = fbModel?.[methodName];
                return typeof fbMethod === "function" ? fbMethod(...args) : null;
              }
            };
          },
        });
      }

      return value;
    },
  });
}

export const prisma: PrismaClient = createResilientPrisma();

export default prisma;
