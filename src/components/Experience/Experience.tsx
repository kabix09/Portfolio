"use client";
import { useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import { experienceData } from "@/constants/experience";
import { useAppContext } from "@/context/AppContext";
import { getTotalExperience, groupJobsByCompany } from "@/lib/experience";
import type { JobId } from "@/types";
import { CompanyHeader } from "./CompanyHeader";
import { ExperienceHeader } from "./ExperienceHeader";
import { RoleItem } from "./RoleItem";

export const Experience = () => {
  const t = useTranslations("sections.experience");
  const { activeProfile } = useAppContext();
  const jobs = experienceData[activeProfile];

  // Stan jest tutaj, a nie w RoleItem, aby przetrwał przełączanie profilu
  const [expandedRoles, setExpandedRoles] = useState<Partial<Record<JobId, boolean>>>({});

  const toggleRole = (id: JobId) =>
    setExpandedRoles((prev) => ({ ...prev, [id]: !prev[id] }));

  const total = useMemo(() => getTotalExperience(jobs), [jobs]);
  const companies = useMemo(() => groupJobsByCompany(jobs), [jobs]);

  return (
    <section className="w-full max-w-[90rem] flex flex-col items-start">
      <ExperienceHeader total={total} />

      {companies.length > 0 ? (
        <div className="w-full flex flex-col gap-[4.5rem]">
          {companies.map((company) => (
            <div
              key={`${activeProfile}-${company.companyKey}`}
              className="w-full flex flex-col gap-[2rem] pb-[3.5rem] border-b border-white/10 last:border-b-0"
            >
              <CompanyHeader company={company} />

              {/* Pionowa oś czasu ze stanowiskami */}
              <div className="relative pl-[2.8rem] ml-[2.7rem] border-l-2 border-white/15 flex flex-col gap-[3.5rem]">
                {company.roles.map((role) => (
                  <RoleItem
                    key={role.id}
                    role={role}
                    isExpanded={!!expandedRoles[role.id]}
                    onToggle={() => toggleRole(role.id)}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="w-full flex flex-col items-center justify-center py-[10rem] border border-dashed border-white/10 rounded-[20px] bg-white/5">
          <p className="text-font-third text-[1.8rem] text-center italic">
            {t("noExperienceYet")}
          </p>
        </div>
      )}
    </section>
  );
};
