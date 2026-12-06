import { redirect } from "next/navigation";
import { getVerifiedAdminSession } from "@/lib/security/session";
import { isAdminInitialized } from "@/lib/services/admin-auth.service";
import { AdminLoginForm, AdminSetupForm } from "./login-client";

export const dynamic = "force-dynamic";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ reason?: string }>;
}) {
  // Server-side verification: if the admin already holds a valid 1h session, redirect to dashboard.
  const existingSession = await getVerifiedAdminSession();
  if (existingSession) {
    redirect("/admin/projects");
  }

  // Server-side authoritative check: setup UI is ONLY ever rendered when 0 admin accounts exist.
  const initialized = await isAdminInitialized();
  const params = await searchParams;
  const sessionExpired = params?.reason === "expired";

  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-background p-4">
      {initialized ? (
        <AdminLoginForm sessionExpired={sessionExpired} />
      ) : (
        <AdminSetupForm />
      )}
    </div>
  );
}
