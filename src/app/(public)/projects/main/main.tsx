"use client";

//npm
import { useState } from "react";

//components
import Filters from "./filters/filters";
import AllProjects from "./all-projects/allProjects";

//types
import { Project, Category } from "../type";

interface props {
  categories: Category[];
  projectsData: Project[];
  initialCategory?: string;
}

export default function Main({
  categories,
  projectsData,
  initialCategory = "all",
}: props) {
  const [filter, setFilter] = useState(initialCategory);
  const showFilters = projectsData.length > 0 && categories.length > 1;

  return (
    <>
      {showFilters && (
        <Filters
          setCurrent={setFilter}
          categories={categories}
          current={filter}
        />
      )}
      <AllProjects
        current={filter}
        projectsData={projectsData}
        onResetFilter={() => setFilter("all")}
      />
    </>
  );
}
