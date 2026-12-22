import { DEFAULT_PROFILE, profileTabs } from "@/constants/profiles";
import { projectsData, smallProjectsData } from "@/constants/projects";
import type { Profile, SectionId } from "@/types";

/** Zamienia wartość z URL na profil; nieznana lub pusta daje profil domyślny */
export const parseProfile = (value: string | null): Profile =>
  profileTabs.find((tab) => tab.id === value)?.id ?? DEFAULT_PROFILE;

/** Sekcje z projektami są ukrywane, gdy profil nie ma w nich żadnych pozycji */
export const isSectionVisible = (section: SectionId, profile: Profile): boolean => {
  switch (section) {
    case "projects":
      return projectsData[profile].length > 0;
    case "small_projects":
      return smallProjectsData[profile].length > 0;
    default:
      return true;
  }
};
