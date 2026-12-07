//components
import Icon from "@/ui/components/illu/icon";
import ProjectCard from "@/ui/components/cards/projectCard";
import StrateSlider from "@/ui/templates/sliders/card-slider/strateSlider";
import Btn from "@/ui/components/btns/btn";

//styles
import "./projectCat.css";

export interface ProjectCatItem {
  name: string;
  slug: string;
  thumbnail?: {
    path: string;
    width: number;
    height: number;
    alt: string;
  } | null;
  category?: {
    name: string;
  } | null;
  tags_join?: {
    tags?: {
      name: string;
      slug: string;
    } | null;
  }[];
}

interface Props {
  title: string;
  slug: string;
  projects: ProjectCatItem[];
}

function getCategoryIcon(slug: string): string {
  switch (slug) {
    case "web-development":
    case "developpement-web":
      return "code-editing";
    case "print-design":
    case "design-print":
      return "print-design";
    case "web-design":
    case "design-web":
      return "web-design";
    case "video-editing":
    case "montage-video":
      return "video-editing";
    default:
      return "";
  }
}

export default function ProjectCat({ title, slug, projects }: Props) {
  const pickedIcon = getCategoryIcon(slug);

  if (!projects || projects.length === 0) {
    return (
      <div className="project-cat">
        <div className="desktop title">
          {pickedIcon && <Icon size={45} picked={pickedIcon} />}
          <h3>{title}</h3>
        </div>
        <div className="no-data">
          <p>Aucun projet trouvé dans cette catégorie.</p>
        </div>
      </div>
    );
  }

  const projectCards = projects.map((project, index) => (
    <ProjectCard
      key={project.slug || index}
      title={project.name}
      href={`/projects/${project.slug}`}
      categoryName={project.category?.name}
      tags={(project.tags_join ?? [])
        .map((item) => item?.tags)
        .filter((tag): tag is { name: string; slug: string } => Boolean(tag))}
      thumbnail={project.thumbnail}
    />
  ));

  return (
    <div className="project-cat">
      <div className="title">
        {pickedIcon && <Icon size={45} picked={pickedIcon} />}
        <h3>{title}</h3>
      </div>
      <StrateSlider
        step={520}
        footerAction={
          <Btn path={`/projects?category=${encodeURIComponent(slug)}`} color="grey">
            Voir plus
          </Btn>
        }
      >
        {projectCards}
      </StrateSlider>
    </div>
  );
}
