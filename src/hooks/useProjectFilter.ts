import { useState } from "react";
import { filterProjects, getCategoryFilters } from "@/lib/projects";
import type { CategoryFilter, Profile, Project } from "@/types";

/** Filtr kategorii projektów, resetowany do "All" przy zmianie profilu */
export const useProjectFilter = (projects: readonly Project[], profile: Profile) => {
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>("All");
  const [filteredProfile, setFilteredProfile] = useState(profile);

  if (filteredProfile !== profile) {
    setFilteredProfile(profile);
    setActiveFilter("All");
  }

  return {
    filters: getCategoryFilters(projects),
    activeFilter,
    setActiveFilter,
    filteredProjects: filterProjects(projects, activeFilter),
  };
};
