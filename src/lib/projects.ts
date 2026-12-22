import type { CategoryFilter, Project, ProjectCategory } from "@/types";

const PRIORITY_CATEGORIES: readonly ProjectCategory[] = ["Laravel", "Vue.js"];
const HIDDEN_CATEGORIES: readonly ProjectCategory[] = ["Web App"];

/** Unikalne kategorie do filtra: "All", potem priorytetowe, potem reszta */
export const getCategoryFilters = (projects: readonly Project[]): CategoryFilter[] => {
  const categories = new Set(
    projects
      .flatMap((project) => project.category)
      .filter((category) => !HIDDEN_CATEGORIES.includes(category))
  );

  const prioritized = PRIORITY_CATEGORIES.filter((category) => categories.has(category));
  const rest = [...categories].filter((category) => !PRIORITY_CATEGORIES.includes(category));

  return ["All", ...prioritized, ...rest];
};

export const filterProjects = (
  projects: readonly Project[],
  filter: CategoryFilter
): readonly Project[] =>
  filter === "All"
    ? projects
    : projects.filter((project) => project.category.includes(filter));
