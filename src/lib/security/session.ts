import "server-only";
import { randomBytes, randomUUID } from "crypto";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { SignJWT, jwtVerify } from "jose";
import { AdminUserRepository } from "@/repositories/admin-user.repository";

export const ADMIN_COOKIE_NAME = "admin_token";
export const ADMIN_COOKIE_PATH = "/admin";
export const SESSION_TTL_SECONDS = 60 * 60; // 1 hour strict TTL
export const JWT_ISSUER = "portfolio-backoffice";
export const JWT_AUDIENCE = "portfolio-admin";

export class UnauthorizedError extends Error {
  constructor(message = "Session invalide ou expirée.") {
    super(message);
    this.name = "UnauthorizedError";
  }
}

export interface AuthenticatedAdmin {
  id: number;
  username: string;
  role: "admin";
  tokenVersion: number;
  jti: string;
  expiresAt: number;
}

const globalForSession = globalThis as unknown as {
  ephemeralJwtKey: Uint8Array | undefined;
  warnedMissingJwtSecret: boolean | undefined;
  revokedJtis: Map<string, number> | undefined;
};

function getRevokedJtis(): Map<string, number> {
  if (!globalForSession.revokedJtis) {
    globalForSession.revokedJtis = new Map();
  }
  return globalForSession.revokedJtis;
}

function pruneRevokedJtis(store: Map<string, number>): void {
  const now = Date.now();
  for (const [jti, expMs] of store.entries()) {
    if (expMs <= now) {
      store.delete(jti);
    }
  }
}

export function revokeJti(jti: string, expSeconds?: number): void {
  const store = getRevokedJtis();
  pruneRevokedJtis(store);
  const expiresAtMs = expSeconds
    ? expSeconds * 1000
    : Date.now() + SESSION_TTL_SECONDS * 1000;
  store.set(jti, expiresAtMs);
}

export function isJtiRevoked(jti: string): boolean {
  const store = getRevokedJtis();
  pruneRevokedJtis(store);
  const expMs = store.get(jti);
  return expMs !== undefined && expMs > Date.now();
}

/**
 * Returns the server-side HMAC-SHA256 signing key.
 * Uses process.env.JWT_SECRET when set, or generates a cryptographically random
 * in-memory fallback key (never hardcoded, never written to disk).
 */
export function getJwtSigningKey(): Uint8Array {
  const envSecret = process.env.JWT_SECRET?.trim();
  if (envSecret && envSecret.length >= 32) {
    return new TextEncoder().encode(envSecret);
  }

  if (envSecret && envSecret.length > 0) {
    if (!globalForSession.warnedMissingJwtSecret) {
      globalForSession.warnedMissingJwtSecret = true;
      console.warn(
        "[Security] JWT_SECRET is shorter than 32 characters; configure a strong 32+ character JWT_SECRET in production.",
      );
    }
    return new TextEncoder().encode(envSecret);
  }

  if (!globalForSession.ephemeralJwtKey) {
    globalForSession.ephemeralJwtKey = new Uint8Array(randomBytes(32));
    if (!globalForSession.warnedMissingJwtSecret) {
      globalForSession.warnedMissingJwtSecret = true;
      console.warn(
        "[Security] JWT_SECRET is not set — using an ephemeral in-memory signing key. Set JWT_SECRET in environment variables for persistent production sessions.",
      );
    }
  }
  return globalForSession.ephemeralJwtKey;
}

async function getCookieSecurityOptions(): Promise<{
  httpOnly: true;
  secure: boolean;
  sameSite: "lax" | "none";
  path: string;
  partitioned?: boolean;
}> {
  const headerStore = await headers();
  const forwardedProto = headerStore.get("x-forwarded-proto");
  const origin = headerStore.get("origin");
  const referer = headerStore.get("referer");

  const isHttps =
    forwardedProto === "https" ||
    Boolean(origin?.startsWith("https://")) ||
    Boolean(referer?.startsWith("https://")) ||
    process.env.NODE_ENV === "production";

  // Server Action fetch() requests from an embedded iframe send sec-fetch-dest="empty"
  // and sec-fetch-site="same-origin", so we cannot rely on those headers alone.
  // Over HTTPS, CHIPS (SameSite=None; Secure; Partitioned) works both in top-level
  // tabs and cross-site preview iframes while keeping cookies site-partitioned.
  if (isHttps) {
    return {
      httpOnly: true,
      secure: true,
      sameSite: "none",
      path: ADMIN_COOKIE_PATH,
      partitioned: true,
    };
  }

  return {
    httpOnly: true,
    secure: false,
    sameSite: "lax",
    path: ADMIN_COOKIE_PATH,
  };
}

/**
 * Private server-only session issuer. NEVER exported from a "use server" module.
 * Issues a strict 1-hour HS256 JWT stored in an HttpOnly cookie scoped to /admin.
 */
export async function issueAdminSession(admin: {
  id: number;
  username: string;
  role: string;
  token_version: number;
}): Promise<void> {
  const jti = randomUUID();
  const key = getJwtSigningKey();

  const token = await new SignJWT({
    username: admin.username,
    role: admin.role,
    ver: admin.token_version,
  })
    .setProtectedHeader({ alg: "HS256", typ: "JWT" })
    .setSubject(String(admin.id))
    .setJti(jti)
    .setIssuer(JWT_ISSUER)
    .setAudience(JWT_AUDIENCE)
    .setIssuedAt()
    .setExpirationTime(`${SESSION_TTL_SECONDS}s`)
    .sign(key);

  const cookieOptions = await getCookieSecurityOptions();
  const cookieStore = await cookies();
  cookieStore.set(ADMIN_COOKIE_NAME, token, {
    ...cookieOptions,
    maxAge: SESSION_TTL_SECONDS,
    expires: new Date(Date.now() + SESSION_TTL_SECONDS * 1000),
  });
}

/**
 * Cryptographically verifies the HttpOnly JWT AND validates live admin identity
 * and token_version against the database. Returns the verified identity object
 * or null if invalid, expired, revoked, or mismatched.
 */
export async function getVerifiedAdminSession(): Promise<AuthenticatedAdmin | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;

  if (!token) {
    return null;
  }

  try {
    const key = getJwtSigningKey();
    const { payload } = await jwtVerify(token, key, {
      algorithms: ["HS256"],
      issuer: JWT_ISSUER,
      audience: JWT_AUDIENCE,
    });

    const sub = payload.sub;
    const jti = payload.jti;
    const role = payload.role;
    const ver = payload.ver;
    const exp = payload.exp;

    if (
      typeof sub !== "string" ||
      !/^\d+$/.test(sub) ||
      typeof jti !== "string" ||
      jti.length === 0 ||
      role !== "admin" ||
      typeof ver !== "number" ||
      !Number.isInteger(ver) ||
      typeof exp !== "number"
    ) {
      return null;
    }

    if (isJtiRevoked(jti)) {
      return null;
    }

    const userId = Number(sub);
    const dbUser = await AdminUserRepository.findById(userId);
    if (!dbUser) {
      return null;
    }

    if (dbUser.role !== "admin" || dbUser.token_version !== ver) {
      return null;
    }

    return {
      id: dbUser.id,
      username: dbUser.username,
      role: "admin",
      tokenVersion: dbUser.token_version,
      jti,
      expiresAt: exp * 1000,
    };
  } catch {
    return null;
  }
}

/**
 * Mandatory server-side guard for every protected back-office page and action.
 * Returns the full verified AuthenticatedAdmin identity or throws UnauthorizedError.
 */
export async function requireAdminSession(): Promise<AuthenticatedAdmin> {
  const session = await getVerifiedAdminSession();
  if (!session) {
    throw new UnauthorizedError();
  }
  return session;
}

/**
 * Defense-in-depth guard for Server Components (layouts & pages):
 * verifies the full cryptographic + DB admin identity and cleanly redirects if invalid.
 */
export async function requireAdminOrRedirect(): Promise<AuthenticatedAdmin> {
  const session = await getVerifiedAdminSession();
  if (!session) {
    redirect("/admin/login?reason=expired");
  }
  return session;
}

/**
 * Revokes the current session immediately on the server (jti blacklist + DB token_version bump)
 * and clears the HttpOnly cookie using the exact matching /admin path.
 */
export async function revokeCurrentAdminSession(): Promise<void> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;

  if (token) {
    try {
      const key = getJwtSigningKey();
      const { payload } = await jwtVerify(token, key, {
        algorithms: ["HS256"],
        issuer: JWT_ISSUER,
        audience: JWT_AUDIENCE,
      });

      if (typeof payload.jti === "string") {
        revokeJti(payload.jti, payload.exp);
      }

      if (typeof payload.sub === "string" && /^\d+$/.test(payload.sub)) {
        await AdminUserRepository.incrementTokenVersion(Number(payload.sub));
      }
    } catch {
      // Token may already be expired or malformed; still purge the cookie below.
    }
  }

  const cookieOptions = await getCookieSecurityOptions();
  cookieStore.set(ADMIN_COOKIE_NAME, "", {
    ...cookieOptions,
    maxAge: 0,
    expires: new Date(0),
  });
}
