"use client";
import { motion, AnimatePresence } from "framer-motion";
import { ProjectCard } from "@/components/ProjectCard/ProjectCard";
import { SectionHeader } from "@/components/SectionHeader/SectionHeader";
import { useProjectFilter } from "@/hooks/useProjectFilter";
import type { Profile, Project } from "@/types";
import { CategoryFilterBar } from "./CategoryFilterBar";

interface ProjectsSectionProps {
  title: string;
  projects: readonly Project[];
  profile: Profile;
}

export const ProjectsSection = ({ title, projects, profile }: ProjectsSectionProps) => {
  const { filters, activeFilter, setActiveFilter, filteredProjects } =
    useProjectFilter(projects, profile);

  return (
    <div className="w-full flex flex-col items-center">
      <SectionHeader title={title} className="mb-[2rem]" />

      <CategoryFilterBar
        filters={filters}
        activeFilter={activeFilter}
        onSelect={setActiveFilter}
      />

      {/* Zmiana filtra wymienia całą siatkę: stara znika, a karty nowej wjeżdżają jak przy scrollu */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`${profile}-${activeFilter}`}
          exit={{ opacity: 0, transition: { duration: 0.15 } }}
          className="w-full grid grid-cols-1 lg:grid-cols-2 gap-[2rem]"
        >
          {filteredProjects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}

          {filteredProjects.length === 0 && (
            <p className="col-span-full text-font-third text-[2rem] text-center py-[5rem]">
              No projects found in this category.
            </p>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
