//components
import ProjectCard from "@/ui/components/cards/projectCard";
import Btn from "@/ui/components/btns/btn";

//styles
import "./allProjects.css";

//types
import { Project } from "../../type";

interface props {
  current: string;
  projectsData: Project[];
  onResetFilter?: () => void;
}

export default function AllProjects({
  current,
  projectsData,
  onResetFilter,
}: props) {
  if (!projectsData || projectsData.length === 0) {
    return (
      <div className="all-projects-container all-projects-empty-wrapper">
        <div className="all-projects-empty">
          <h2>Aucun projet publié pour le moment</h2>
          <p>
            Les réalisations seront ajoutées ici prochainement. En attendant,
            n&apos;hésitez pas à découvrir mon parcours ou à me contacter.
          </p>
          <div className="all-projects-empty-actions">
            <Btn path="/" color="blue">
              Retour à l&apos;accueil
            </Btn>
            <Btn path="/contact" color="dark-grey">
              Me contacter
            </Btn>
          </div>
        </div>
      </div>
    );
  }

  const filteredProjects = projectsData.filter(
    (value) => value.category === current || current === "all",
  );

  if (filteredProjects.length === 0) {
    return (
      <div className="all-projects-container all-projects-empty-wrapper">
        <div className="all-projects-empty">
          <h2>Aucun projet dans cette catégorie</h2>
          <p>Aucun projet ne correspond actuellement au filtre sélectionné.</p>
          {onResetFilter && (
            <div className="all-projects-empty-actions">
              <Btn type="button" color="blue" onClick={onResetFilter}>
                Voir tous les projets
              </Btn>
            </div>
          )}
        </div>
      </div>
    );
  }

  const allProjectsEl = filteredProjects.map((param, index) => (
    <li key={param.url || index}>
      <ProjectCard
        portrait={true}
        title={param.title}
        categoryName={param.categoryName}
        agency={param.agency}
        tags={param.tags}
        thumbnail={param.thumbnail}
        href={param.url}
      />
    </li>
  ));

  return (
    <div className="all-projects-container">
      <ul className="all-projects">{allProjectsEl}</ul>
    </div>
  );
}
