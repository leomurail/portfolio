//db
import prisma from "@/lib/prisma";

//components
import Hero from "./main/hero/hero";
import Main from "./main/main";

//types
import { Project, Category } from "./type";
import { resolveProjectAgency } from "@/lib/projects/agency";

interface PageProps {
  searchParams?: Promise<{ category?: string }>;
}

export const dynamic = "force-dynamic";

export default async function Page({ searchParams }: PageProps) {
  const resolvedSearchParams = searchParams ? await searchParams : undefined;
  const requestedCategory = resolvedSearchParams?.category?.trim() || "all";

  const [projectsData, categoriesData] = await Promise.all([
    prisma.projects.findMany({
      orderBy: {
        id: "desc",
      },
      select: {
        name: true,
        url: true,
        other_url: true,
        slug: true,
        tags_join: {
          select: {
            tags: true,
          },
        },
        thumbnail: true,
        category: {
          select: {
            name: true,
            color: true,
            slug: true,
          },
        },
      },
    }),
    prisma.categories.findMany({
      orderBy: {
        id: "asc",
      },
    }),
  ]);

  const formattedProjectsData: Project[] = (projectsData ?? []).map((param) => ({
    url: "/projects/" + param.slug,
    category: param.category?.slug ?? "",
    categoryName: param.category?.name ?? undefined,
    agency: resolveProjectAgency(param.other_url),
    color: param.category?.color ?? "#0045f3",
    title: param.name,
    thumbnail: param.thumbnail ?? null,
    tags: (param.tags_join ?? [])
      .map((value) => value?.tags)
      .filter((tag): tag is { id: number; name: string; slug: string } =>
        Boolean(tag),
      )
      .map((tag) => ({ name: tag.name, slug: tag.slug })),
  }));

  const categories: Category[] = (categoriesData ?? []).map((param) => ({
    name: param.name,
    slug: param.slug,
    color: param.color,
    icon: param.icon ?? null,
  }));

  if (categories.length > 0) {
    categories.unshift({
      name: "Tout",
      slug: "all",
      color: "yellow",
    });
  }

  const initialCategory = categories.some(
    (cat) => cat.slug === requestedCategory,
  )
    ? requestedCategory
    : "all";

  return (
    <section id="projects" className="no-max-width">
      <Hero />
      <section className="projects-part">
        <Main
          projectsData={formattedProjectsData}
          categories={categories}
          initialCategory={initialCategory}
        />
      </section>
    </section>
  );
}
