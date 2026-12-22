import type { IconType } from "react-icons";

/** Identyfikatory sekcji strony — odpowiadają atrybutom `id` w DOM */
export type SectionId =
  | "home"
  | "about"
  | "education"
  | "experience"
  | "projects"
  | "small_projects";

export interface NavLink {
  section: SectionId;
  icon: IconType;
}

export interface SocialLink {
  icon: IconType;
  url: string | undefined;
}
