"use client";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Github, ExternalLink } from "lucide-react";
import type { Project } from "@/types";
import { ProjectGallery } from "./ProjectGallery";
import { TechnologyList } from "./TechnologyList";

interface ProjectCardProps {
  project: Project;
  index: number;
}

export const ProjectCard = ({ project, index }: ProjectCardProps) => {
  const { title, category, description, images, technologies, projectLink, githubLink, date, fullWidth } = project;
  const t = useTranslations("sections.projects");
  const hasImages = images.length > 0;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      // KLUCZOWA ZMIANA: col-span-2 dla projektów ze zdjęciami lub fullWidth, col-span-1 dla reszty
      className={`group relative w-full flex flex-col ${
        (hasImages || fullWidth) ? "lg:flex-row lg:col-span-2" : "col-span-1"
      } gap-[2.5rem] p-[2.5rem] bg-primary-lighter border border-white/5 rounded-[2.5rem] hover:border-accent/30 transition-all duration-300`}
    >
      {hasImages && (
        <div className="w-full lg:w-[45%] flex-shrink-0 flex flex-col">
          <ProjectGallery images={images} title={t(title)} />
          <TechnologyList technologies={technologies} className="mt-[1.5rem]" />
        </div>
      )}

      <div className="flex flex-col flex-1 justify-between">
        <div>
          <div className="flex justify-between items-start mb-[1.5rem]">
            <div className="w-full flex flex-col gap-[0.8rem]">
              {/* Category & Date */}
              <div className="flex items-center justify-between">

                {/* Category container */}
                <div className="flex items-center gap-[0.5rem]">
                  {category.map((cat, idx) => (
                    <span key={`category-${idx}`} className="w-fit text-accent text-[1.1rem] font-medium bg-accent/10 px-[1rem] py-[0.2rem] rounded-full">
                      {cat}
                    </span>
                  ))}
                </div>
                
                <span className="text-accent text-[1.2rem] font-medium px-[1rem] py-[0.2rem]">
                  {date}
                </span>
              </div>

              {/* Tytuł */}
              <h3 className={`${hasImages ? "text-[2.4rem]" : "text-[2rem]"} font-bold leading-tight text-font-main`}>
                {t(title)}
              </h3>
            </div>
            
            <div className="flex gap-[1.2rem] pt-[0.5rem]">
              {githubLink && (
                <a href={githubLink} target="_blank" rel="noreferrer" className="text-font-third hover:text-accent transition-colors">
                  <Github size={20} />
                </a>
              )}
              {projectLink && (
                <a href={projectLink} target="_blank" rel="noreferrer" className="text-font-third hover:text-accent transition-colors">
                  <ExternalLink size={20} />
                </a>
              )}
            </div>
          </div>

          <p className={`text-font-third ${hasImages ? "text-[1.5rem]" : "text-[1.4rem]"} leading-[1.6] mb-[2rem]`}>
            {t(description)}
          </p>
        </div>

        {!hasImages && <TechnologyList technologies={technologies} />}
      </div>
    </motion.div>
  );
};
