//db
import prisma from "@/lib/prisma";

//components
import ProjectCat from "./projectCat";
import Btn from "@/ui/components/btns/btn";
import Icon from "@/ui/components/illu/icon";

//styles
import "./projectPart.css";

export default async function ProjectPart() {
  const categoriesWithProjects = await prisma.categories.findMany({
    orderBy: {
      id: "asc",
    },
    include: {
      projects: {
        orderBy: {
          id: "desc",
        },
        select: {
          name: true,
          slug: true,
          thumbnail: {
            select: {
              path: true,
              width: true,
              height: true,
              alt: true,
            },
          },
          category: {
            select: {
              name: true,
            },
          },
          tags_join: {
            select: {
              tags: {
                select: {
                  name: true,
                  slug: true,
                },
              },
            },
          },
        },
      },
    },
  });

  const nonEmptyCategories = categoriesWithProjects.filter(
    (category) => (category.projects ?? []).length > 0,
  );

  if (nonEmptyCategories.length === 0) {
    return (
      <section id="project-part" className="project-part no-max-width">
        <div className="container">
          <div className="top">
            <h2>MES PROJETS</h2>
          </div>
          <div className="projects-empty-state">
            <h3>Aucun projet publié pour le moment</h3>
            <p>
              Mes prochaines réalisations apparaîtront ici dès qu&apos;elles
              seront publiées.
            </p>
            <Btn path="/contact" color="blue">
              Me contacter
            </Btn>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="project-part" className="project-part no-max-width">
      <div className="container">
        <div className="top">
          <h2>MES PROJETS</h2>
          <Btn path="/projects" color="blue">
            Tous les projets <Icon picked="eye" size={20} />
          </Btn>
        </div>
        <ul className="project-cats">
          {nonEmptyCategories.map((category) => (
            <li key={category.id} className="project-cat-li">
              <ProjectCat
                title={category.name}
                slug={category.slug}
                icon={category.icon}
                projects={category.projects ?? []}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
