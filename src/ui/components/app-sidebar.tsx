"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  FolderGit2,
  Tags,
  Layers,
  Image as ImageIcon,
  ArrowUpRight,
  LogOut,
  Milestone,
  Wrench,
  Workflow,
  HelpCircle,
  ShoppingBag,
  Mail,
  Scale,
  type LucideIcon,
} from "lucide-react";
import { logout } from "@/lib/actions/auth";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarFooter,
} from "@/ui/components/ui/sidebar";

interface NavItem {
  title: string;
  url: string;
  icon: LucideIcon;
  exact?: boolean;
}

interface NavGroup {
  label: string;
  items: NavItem[];
}

const navGroups: NavGroup[] = [
  {
    label: "Portfolio",
    items: [
      { title: "Projets", url: "/admin/projects", icon: FolderGit2 },
      { title: "Catégories", url: "/admin/categories", icon: Layers },
      { title: "Tags", url: "/admin/tags", icon: Tags },
      { title: "Miniatures", url: "/admin/thumbnails", icon: ImageIcon },
    ],
  },
  {
    label: "Profil & Parcours",
    items: [
      { title: "Parcours / Timeline", url: "/admin/journey", icon: Milestone },
      { title: "Compétences & Outils", url: "/admin/skills", icon: Wrench },
      { title: "Processus & IA", url: "/admin/process", icon: Workflow },
      { title: "FAQ", url: "/admin/faq", icon: HelpCircle },
    ],
  },
  {
    label: "Ma Marque (CLIVER)",
    items: [
      {
        title: "Produits & Vidéos",
        url: "/admin/brand/products",
        icon: ShoppingBag,
      },
    ],
  },
  {
    label: "Site & Légal",
    items: [
      {
        title: "Contact & Réseaux",
        url: "/admin/contact-settings",
        icon: Mail,
      },
      { title: "Pages légales", url: "/admin/legal", icon: Scale },
    ],
  },
];

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = async () => {
    await logout();
    router.replace("/admin/login");
    router.refresh();
  };

  return (
    <Sidebar {...props}>
      <SidebarHeader className="h-14 flex items-center px-4 justify-between border-b">
        <Link
          href="/admin/projects"
          className="flex items-center gap-2 font-semibold text-lg"
        >
          Léo{" "}
          <span className="text-muted-foreground font-normal">
            | Back-Office
          </span>
        </Link>
      </SidebarHeader>
      <SidebarContent>
        {navGroups.map((group) => (
          <SidebarGroup key={group.label}>
            <SidebarGroupLabel>{group.label}</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {group.items.map((item) => {
                  const isActive = item.exact
                    ? pathname === item.url
                    : pathname?.startsWith(item.url);

                  return (
                    <SidebarMenuItem key={item.url}>
                      <SidebarMenuButton asChild isActive={isActive}>
                        <Link href={item.url}>
                          <item.icon />
                          <span>{item.title}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  );
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>
      <SidebarFooter className="border-t p-4">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild>
              <Link
                href="/"
                target="_blank"
                className="flex items-center gap-2"
              >
                <ArrowUpRight />
                <span>Voir le site</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton
              variant="outline"
              onClick={handleLogout}
              className="text-destructive hover:text-destructive hover:bg-destructive/10"
            >
              <LogOut />
              <span>Déconnexion</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
