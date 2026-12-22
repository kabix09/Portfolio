import { useTranslations } from "next-intl";
import { toDuration } from "@/lib/experience";
import type { CompanyGroup } from "@/types";

interface CompanyHeaderProps {
  company: CompanyGroup;
}

export const CompanyHeader = ({ company }: CompanyHeaderProps) => {
  const t = useTranslations("sections.experience");
  const initial = company.employerName.trim().charAt(0).toUpperCase() || "?";
  const { years, months } = toDuration(company.totalMonths);
  const formattedDuration = [
    years > 0 && t("labels.years", { count: years }),
    months > 0 && t("labels.months", { count: months }),
  ].filter(Boolean).join(" ");

  return (
    <div className="flex items-center gap-[1.8rem]">
      {company.logoLink ? (
        <img
          src={company.logoLink}
          alt={`${company.employerName} logo`}
          className="w-[5.6rem] h-[5.6rem] rounded-full object-contain bg-white/5 p-1.5 border border-white/10 shrink-0"
        />
      ) : (
        <div className="w-[5.6rem] h-[5.6rem] rounded-full bg-accent text-white flex items-center justify-center text-[2.2rem] font-bold shrink-0 select-none">
          {initial}
        </div>
      )}

      <div className="flex flex-col">
        <div className="flex items-center gap-3">
          <h3 className="text-[2.1rem] font-bold text-font-main leading-snug">
            {company.employerName}
          </h3>
          {company.link && (
            <a
              href={company.link}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[1.4rem] text-accent hover:underline"
            >
              ↗
            </a>
          )}
        </div>

        {formattedDuration && (
          <p className="text-[1.4rem] text-font-third">
            {formattedDuration}
          </p>
        )}

        {company.location && (
          <p className="text-[1.35rem] text-font-third/80">
            {company.location}
          </p>
        )}
      </div>
    </div>
  );
};
