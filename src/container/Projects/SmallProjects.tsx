"use client";
import { useTranslations } from "next-intl";
import { ProjectsSection } from "@/components/ProjectsSection/ProjectsSection";
import { smallProjectsData } from "@/constants/projects";
import { useAppContext } from "@/context/AppContext";

export const SmallProjects = () => {
  const t = useTranslations("sections.small_projects");
  const { activeProfile } = useAppContext();

  return (
    <ProjectsSection
      title={t("headers.small_projects")}
      projects={smallProjectsData[activeProfile]}
      profile={activeProfile}
    />
  );
};
