import { useTranslations } from "next-intl";
import type { Project } from "@/types";

interface TechnologyListProps {
  technologies: Project["technologies"];
  className?: string;
}

export const TechnologyList = ({ technologies, className = "" }: TechnologyListProps) => {
  const t = useTranslations("sections.projects");

  return (
    <div className={`flex flex-wrap gap-[0.8rem] ${className}`}>
      {technologies.map((techKey) => (
        <span
          key={techKey}
          className="text-[1.1rem] px-[1rem] py-[0.3rem] bg-primary/40 text-font-main rounded-[0.6rem] border border-white/5 group-hover:border-accent/20 transition-colors"
        >
          {t(techKey)}
        </span>
      ))}
    </div>
  );
};
