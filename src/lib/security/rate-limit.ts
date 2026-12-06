import "server-only";
import { headers } from "next/headers";

export const MAX_FAILED_ATTEMPTS = 5;
export const WINDOW_MS = 15 * 60 * 1000; // 15 minutes
export const LOCKOUT_MS = 15 * 60 * 1000; // 15 minutes

interface RateLimitEntry {
  count: number;
  windowStart: number;
  lockedUntil: number | null;
}

const globalForRateLimit = globalThis as unknown as {
  authRateLimitMap: Map<string, RateLimitEntry> | undefined;
};

function getStore(): Map<string, RateLimitEntry> {
  if (!globalForRateLimit.authRateLimitMap) {
    globalForRateLimit.authRateLimitMap = new Map();
  }
  return globalForRateLimit.authRateLimitMap;
}

function pruneExpired(store: Map<string, RateLimitEntry>, now: number) {
  if (store.size < 500) return;
  for (const [key, entry] of store.entries()) {
    const expiredLock = !entry.lockedUntil || entry.lockedUntil <= now;
    const expiredWindow = now - entry.windowStart > WINDOW_MS;
    if (expiredLock && expiredWindow) {
      store.delete(key);
    }
  }
}

export async function getClientIp(): Promise<string> {
  const headerStore = await headers();
  const forwardedFor = headerStore.get("x-forwarded-for");
  if (forwardedFor) {
    const firstIp = forwardedFor.split(",")[0]?.trim();
    if (firstIp) return firstIp.slice(0, 64);
  }
  const realIp = headerStore.get("x-real-ip")?.trim();
  if (realIp) return realIp.slice(0, 64);
  return "unknown";
}

export function checkRateLimit(key: string): {
  allowed: boolean;
  retryAfterSeconds: number;
  remainingAttempts: number;
} {
  const store = getStore();
  const now = Date.now();
  pruneExpired(store, now);

  const entry = store.get(key);
  if (!entry) {
    return {
      allowed: true,
      retryAfterSeconds: 0,
      remainingAttempts: MAX_FAILED_ATTEMPTS,
    };
  }

  if (entry.lockedUntil && entry.lockedUntil > now) {
    return {
      allowed: false,
      retryAfterSeconds: Math.ceil((entry.lockedUntil - now) / 1000),
      remainingAttempts: 0,
    };
  }

  if (now - entry.windowStart > WINDOW_MS) {
    store.delete(key);
    return {
      allowed: true,
      retryAfterSeconds: 0,
      remainingAttempts: MAX_FAILED_ATTEMPTS,
    };
  }

  return {
    allowed: true,
    retryAfterSeconds: 0,
    remainingAttempts: Math.max(0, MAX_FAILED_ATTEMPTS - entry.count),
  };
}

export function recordRateLimitFailure(key: string): {
  attempts: number;
  lockedUntil: number | null;
  retryAfterSeconds: number;
} {
  const store = getStore();
  const now = Date.now();
  const existing = store.get(key);

  let entry: RateLimitEntry;
  if (!existing || now - existing.windowStart > WINDOW_MS) {
    entry = { count: 1, windowStart: now, lockedUntil: null };
  } else {
    entry = {
      count: existing.count + 1,
      windowStart: existing.windowStart,
      lockedUntil: existing.lockedUntil,
    };
  }

  if (entry.count >= MAX_FAILED_ATTEMPTS) {
    entry.lockedUntil = now + LOCKOUT_MS;
  }

  store.set(key, entry);

  return {
    attempts: entry.count,
    lockedUntil: entry.lockedUntil,
    retryAfterSeconds: entry.lockedUntil
      ? Math.ceil((entry.lockedUntil - now) / 1000)
      : 0,
  };
}

export function clearRateLimit(key: string): void {
  getStore().delete(key);
}

/**
 * Progressive delay on failed login attempts to slow down automated guessing.
 */
export async function applyFailureBackoff(attemptCount: number): Promise<void> {
  const clamped = Math.max(1, Math.min(attemptCount, MAX_FAILED_ATTEMPTS));
  const delayMs = 300 + clamped * 200; // 500ms -> 1300ms
  await new Promise((resolve) => setTimeout(resolve, delayMs));
}
