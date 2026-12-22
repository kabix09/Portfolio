import { useTranslations } from "next-intl";
import { VscDebugBreakpointFunction } from "react-icons/vsc";
import type { TechColumns } from "@/types";

interface RoleTechStackProps {
  columns: TechColumns;
}

export const RoleTechStack = ({ columns }: RoleTechStackProps) => {
  const t = useTranslations("sections.experience");

  return (
    <div className="mt-5">
      <p className="text-[1.4rem] font-bold uppercase tracking-widest text-font-main mb-4 opacity-70">
        {t("headers.usedTech")}
      </p>
      <div className="flex gap-[2rem] md:gap-[8rem]">
        {columns.map((column, colIdx) => (
          <ul key={colIdx} className="flex flex-col gap-3">
            {column.map((tech) => (
              <li
                key={tech}
                className="flex items-center gap-3 text-[1.4rem] text-font-third"
              >
                <VscDebugBreakpointFunction
                  className="text-accent/50"
                  size={14}
                />
                {tech}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
};
