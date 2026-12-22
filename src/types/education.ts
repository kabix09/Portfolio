import type { MessageKey } from "./i18n";

type EducationKey = MessageKey<"sections.education">;

export interface EducationItem {
  school: EducationKey;
  degree: EducationKey;
  years: EducationKey;
  description: EducationKey;
  tools: readonly EducationKey[];
}
