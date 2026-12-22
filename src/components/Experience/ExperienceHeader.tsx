import { useTranslations } from "next-intl";
import type { Duration } from "@/types";

interface ExperienceHeaderProps {
  total: Duration;
}

export const ExperienceHeader = ({ total: { years, months } }: ExperienceHeaderProps) => {
  const t = useTranslations("sections.experience");

  return (
    <div className="w-full text-left mb-[3rem]">
      <h2 className="text-[3.5rem] font-bold text-font-main">
        {t("headers.experience")}
      </h2>

      <div className="w-[6rem] h-[4px] bg-accent mt-2 rounded-full" />

      <div className="mt-4 flex items-end justify-end gap-3 text-[1.5rem] text-neutral-400 mr-[2rem] md:mr-[100px]">
        <span>{t("labels.total")}</span>

        <span className="flex items-end gap-1">
          {years > 0 && (
            <span className="text-[1.7rem] font-semibold text-accent">
              {years}
            </span>
          )}

          {months > 0 && (
            <span className="text-[1.7rem] font-semibold text-accent inline-flex flex-col items-center leading-none">
              <span className="text-sm">{months}</span>
              <span className="w-full border-t border-neutral-500 my-[2px]" />
              <span className="text-sm">12</span>
            </span>
          )}

          {years === 0 && months === 0 && (
            <span className="text-[1.7rem] font-semibold text-accent">0</span>
          )}
        </span>

        <span>{t("labels.yearsOfExperience")}</span>
      </div>
    </div>
  );
};
