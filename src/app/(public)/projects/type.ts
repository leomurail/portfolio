import type { ProjectAgency } from "@/lib/projects/agency";

export type Project = {
  url: string;
  color: string;
  title: string;
  category: string;
  categoryName?: string;
  agency?: ProjectAgency | null;
  thumbnail?: {
    path: string;
    alt: string;
    width: number;
    height: number;
  } | null;
  tags: {
    name: string;
    slug: string;
  }[];
};

export type Category = {
  name: string;
  slug: string;
  color: string;
  icon?: string | null;
};
