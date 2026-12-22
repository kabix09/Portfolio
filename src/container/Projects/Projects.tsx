"use client";
import { useTranslations } from "next-intl";
import { ProjectsSection } from "@/components/ProjectsSection/ProjectsSection";
import { projectsData } from "@/constants/projects";
import { useAppContext } from "@/context/AppContext";

export const Projects = () => {
  const t = useTranslations("sections.projects");
  const { activeProfile } = useAppContext();

  return (
    <ProjectsSection
      title={t("headers.projects")}
      projects={projectsData[activeProfile]}
      profile={activeProfile}
    />
  );
};
