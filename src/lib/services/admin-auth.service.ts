import "server-only";
import {
  AdminAlreadyInitializedError,
  AdminUserRepository,
} from "@/repositories/admin-user.repository";
import {
  dummyPasswordVerify,
  hashPassword,
  verifyPassword,
} from "@/lib/security/password";
import {
  LOCKOUT_MS,
  MAX_FAILED_ATTEMPTS,
  applyFailureBackoff,
  checkRateLimit,
  clearRateLimit,
  getClientIp,
  recordRateLimitFailure,
} from "@/lib/security/rate-limit";
import {
  issueAdminSession,
  revokeCurrentAdminSession,
} from "@/lib/security/session";
import { AdminLoginSchema, AdminSetupSchema } from "@/lib/security/validation";

export interface AuthActionResult {
  success: boolean;
  error?: string;
  retryAfterSeconds?: number;
  locked?: boolean;
}

function formatRetryMessage(seconds: number): string {
  const minutes = Math.max(1, Math.ceil(seconds / 60));
  return `Trop de tentatives échouées. Veuillez réessayer dans ${minutes} minute${minutes > 1 ? "s" : ""}.`;
}

export async function isAdminInitialized(): Promise<boolean> {
  const count = await AdminUserRepository.count();
  return count > 0;
}

/**
 * One-time initial admin creation.
 * Permanently disabled at BOTH the service level and database level once 1 admin exists.
 */
export async function setupInitialAdminAccount(rawInput: {
  username: unknown;
  password: unknown;
  confirmPassword: unknown;
}): Promise<AuthActionResult> {
  const ip = await getClientIp();
  const setupRateKey = `setup:ip:${ip}`;
  const rateState = checkRateLimit(setupRateKey);
  if (!rateState.allowed) {
    return {
      success: false,
      locked: true,
      retryAfterSeconds: rateState.retryAfterSeconds,
      error: formatRetryMessage(rateState.retryAfterSeconds),
    };
  }

  // Hard server-side gate before even validating input
  if (await isAdminInitialized()) {
    recordRateLimitFailure(setupRateKey);
    return {
      success: false,
      error: "L'initialisation du compte administrateur est définitivement verrouillée.",
    };
  }

  const parsed = AdminSetupSchema.safeParse(rawInput);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0]?.message;
    return {
      success: false,
      error: firstIssue || "Veuillez vérifier les champs saisis.",
    };
  }

  try {
    const passwordHash = await hashPassword(parsed.data.password);
    const createdAdmin = await AdminUserRepository.createInitialAdmin(
      parsed.data.username,
      passwordHash,
    );

    clearRateLimit(setupRateKey);
    await issueAdminSession(createdAdmin);

    return { success: true };
  } catch (err) {
    if (err instanceof AdminAlreadyInitializedError) {
      recordRateLimitFailure(setupRateKey);
      return {
        success: false,
        error: "L'initialisation du compte administrateur est définitivement verrouillée.",
      };
    }
    return {
      success: false,
      error: "Impossible de créer le compte administrateur.",
    };
  }
}

/**
 * Authenticates an admin user against the MySQL AdminUsers table with:
 * - IP & account brute-force rate limiting
 * - Constant-time scrypt password verification (+ dummy hash when user not found)
 * - Progressive failure backoff & temporary 15-minute lockout
 * - 1-hour HttpOnly JWT session issuance
 */
export async function authenticateAdminAccount(rawInput: {
  username: unknown;
  password: unknown;
}): Promise<AuthActionResult> {
  const ip = await getClientIp();
  const ipKey = `login:ip:${ip}`;

  const ipRate = checkRateLimit(ipKey);
  if (!ipRate.allowed) {
    return {
      success: false,
      locked: true,
      retryAfterSeconds: ipRate.retryAfterSeconds,
      error: formatRetryMessage(ipRate.retryAfterSeconds),
    };
  }

  const parsed = AdminLoginSchema.safeParse(rawInput);
  if (!parsed.success) {
    return {
      success: false,
      error: "Identifiant et mot de passe requis.",
    };
  }

  const normalizedUsername = parsed.data.username.toLowerCase();
  const userKey = `login:user:${normalizedUsername}`;
  const userRate = checkRateLimit(userKey);
  if (!userRate.allowed) {
    return {
      success: false,
      locked: true,
      retryAfterSeconds: userRate.retryAfterSeconds,
      error: formatRetryMessage(userRate.retryAfterSeconds),
    };
  }

  const adminUser = await AdminUserRepository.findByUsername(normalizedUsername);

  // Check persistent DB-level lockout on the account
  if (adminUser?.locked_until && adminUser.locked_until.getTime() > Date.now()) {
    const retryAfterSeconds = Math.ceil(
      (adminUser.locked_until.getTime() - Date.now()) / 1000,
    );
    return {
      success: false,
      locked: true,
      retryAfterSeconds,
      error: formatRetryMessage(retryAfterSeconds),
    };
  }

  if (!adminUser) {
    // Perform identical scrypt work to avoid timing-based username enumeration
    await dummyPasswordVerify(parsed.data.password);
    const ipFail = recordRateLimitFailure(ipKey);
    const userFail = recordRateLimitFailure(userKey);
    await applyFailureBackoff(Math.max(ipFail.attempts, userFail.attempts));

    const retry = Math.max(ipFail.retryAfterSeconds, userFail.retryAfterSeconds);
    if (retry > 0) {
      return {
        success: false,
        locked: true,
        retryAfterSeconds: retry,
        error: formatRetryMessage(retry),
      };
    }

    return {
      success: false,
      error: "Identifiant ou mot de passe incorrect.",
    };
  }

  const passwordValid = await verifyPassword(
    parsed.data.password,
    adminUser.password_hash,
  );

  if (!passwordValid || adminUser.role !== "admin") {
    const ipFail = recordRateLimitFailure(ipKey);
    const userFail = recordRateLimitFailure(userKey);

    const nextDbAttempts = adminUser.failed_attempts + 1;
    const dbLockUntil =
      nextDbAttempts >= MAX_FAILED_ATTEMPTS
        ? new Date(Date.now() + LOCKOUT_MS)
        : null;

    await AdminUserRepository.recordFailedAttempt(
      adminUser.id,
      nextDbAttempts >= MAX_FAILED_ATTEMPTS ? 0 : nextDbAttempts,
      dbLockUntil,
    );

    await applyFailureBackoff(
      Math.max(ipFail.attempts, userFail.attempts, nextDbAttempts),
    );

    const retrySeconds = Math.max(
      ipFail.retryAfterSeconds,
      userFail.retryAfterSeconds,
      dbLockUntil ? Math.ceil((dbLockUntil.getTime() - Date.now()) / 1000) : 0,
    );

    if (retrySeconds > 0) {
      return {
        success: false,
        locked: true,
        retryAfterSeconds: retrySeconds,
        error: formatRetryMessage(retrySeconds),
      };
    }

    return {
      success: false,
      error: "Identifiant ou mot de passe incorrect.",
    };
  }

  // Successful login: reset DB & memory rate-limit state and issue 1h HttpOnly JWT
  clearRateLimit(ipKey);
  clearRateLimit(userKey);
  if (adminUser.failed_attempts > 0 || adminUser.locked_until !== null) {
    await AdminUserRepository.resetFailedAttempts(adminUser.id);
  }

  await issueAdminSession(adminUser);

  return { success: true };
}

export async function logoutAdminAccount(): Promise<void> {
  await revokeCurrentAdminSession();
}
