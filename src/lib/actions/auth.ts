"use server";

import {
  type AuthActionResult,
  authenticateAdminAccount,
  logoutAdminAccount,
  setupInitialAdminAccount,
} from "@/lib/services/admin-auth.service";

/**
 * Public Server Action: authenticates an existing admin user stored in MySQL.
 * Internal session issuance (issueAdminSession) is strictly isolated in server-only modules
 * and is never exposed as a Server Action.
 */
export async function login(formData: FormData): Promise<AuthActionResult> {
  return await authenticateAdminAccount({
    username: formData.get("username"),
    password: formData.get("password"),
  });
}

/**
 * Public Server Action: one-time initial admin creation.
 * Permanently locked at both service and database levels once an admin exists.
 */
export async function setupAdmin(
  formData: FormData,
): Promise<AuthActionResult> {
  return await setupInitialAdminAccount({
    username: formData.get("username"),
    password: formData.get("password"),
    confirmPassword: formData.get("confirmPassword"),
  });
}

/**
 * Public Server Action: revokes the active session on the server and clears the HttpOnly cookie.
 */
export async function logout(): Promise<void> {
  await logoutAdminAccount();
}
