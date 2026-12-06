import { redirect } from "next/navigation";
import { ShieldCheck } from "lucide-react";
import { getVerifiedAdminSession } from "@/lib/security/session";
import { AppSidebar } from "@/ui/components/app-sidebar";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/ui/components/ui/sidebar";

export const dynamic = "force-dynamic";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Defense-in-depth server-side identity check independent of Edge middleware.
  const admin = await getVerifiedAdminSession();
  if (!admin) {
    redirect("/admin/login?reason=expired");
  }

  return (
    <SidebarProvider>
      <AppSidebar variant="sidebar" />
      <SidebarInset className="flex flex-col min-h-screen">
        <header className="flex h-14 shrink-0 items-center justify-between border-b px-4 bg-background z-10 sticky top-0">
          <div className="flex items-center gap-2">
            <SidebarTrigger className="-ml-1" />
          </div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <ShieldCheck className="h-4 w-4 text-primary" />
            <span>{admin.username}</span>
          </div>
        </header>
        <main className="flex-1 overflow-auto">
          <div className="admin-content-container">{children}</div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
