import type { MessageKey } from "./i18n";

type ProjectKey = MessageKey<"sections.projects">;

export type ProjectCategory =
  | "Web App"
  | "Laravel"
  | "Vue.js"
  | "React"
  | "C#"
  | "Data Engineering"
  | "Power BI"
  | "Recommender System"
  | "NLP Analysis"
  | "MSBI";

export type CategoryFilter = "All" | ProjectCategory;

export interface Project {
  id: string;
  title: ProjectKey;
  category: readonly ProjectCategory[];
  description: ProjectKey;
  images: readonly string[];
  technologies: readonly ProjectKey[];
  projectLink?: string;
  githubLink?: string;
  date: string;
  /** Karta na pełną szerokość, nawet gdy projekt nie ma zdjęć */
  fullWidth?: boolean;
}
