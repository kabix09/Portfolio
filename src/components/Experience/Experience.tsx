"use client";
import React, { useState, useContext, useMemo } from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { useTranslations } from "next-intl";
import { VscDebugBreakpointFunction } from "react-icons/vsc";
import { experienceData } from "@/constants/experience";
import { AppContext } from "@/context/AppContext";

interface JobItem {
  name: string;
  employerName: string;
  link?: string;
  logoLink?: string;
  location?: string;
  employmentType?: string;
  from: string;
  to: string;
  duties: number;
  techStack: {
    column01?: string[];
    column02?: string[];
    column03?: string[];
  };
}

interface CompanyGroup {
  companyKey: string;
  employerName: string;
  link?: string;
  logoLink?: string;
  location?: string;
  totalMonths: number;
  roles: JobItem[];
}

const PREVIEW_DUTIES_COUNT = 2;

const textMotion: Variants = {
  rest: { x: 0, transition: { duration: 0.2, ease: "easeInOut" } },
  hover: { x: 8, transition: { duration: 0.2, ease: "easeInOut" } },
};

const listVariants: Variants = {
  hidden: { opacity: 0, y: 6 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.2, ease: "easeOut" },
  },
  exit: {
    opacity: 0,
    y: -4,
    transition: { duration: 0.15, ease: "easeIn" },
  },
};

const parseDate = (value: string, now: Date) => {
  if (!value || value === "Present") return now;
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? now : parsed;
};

const diffInMonths = (from: Date, to: Date) => {
  const fromIndex = from.getFullYear() * 12 + from.getMonth();
  const toIndex = to.getFullYear() * 12 + to.getMonth();
  return Math.max(0, toIndex - fromIndex + 1);
};

const formatDuration = (monthsCount: number) => {
  if (monthsCount <= 0) return "";
  const yrs = Math.floor(monthsCount / 12);
  const mos = monthsCount % 12;
  const parts: string[] = [];
  if (yrs > 0) parts.push(`${yrs} ${yrs === 1 ? "rok" : yrs < 5 ? "lata" : "lat"}`);
  if (mos > 0) parts.push(`${mos} mies.`);
  return parts.join(" ");
};

export const Experience = () => {
  const t = useTranslations("sections.experience");
  const context = useContext(AppContext);

  const activeProfile = context?.activeProfile || "backend";
  const jobs: JobItem[] = experienceData[activeProfile] || [];
  const hasExperience = jobs.length > 0;

  // Przechowuje identyfikatory rozwiniętych stanowisk (np. `${activeProfile}-${job.name}`)
  const [expandedRoles, setExpandedRoles] = useState<Record<string, boolean>>({});

  const toggleRoleExpand = (roleKey: string) => {
    setExpandedRoles((prev) => ({
      ...prev,
      [roleKey]: !prev[roleKey],
    }));
  };

  // Łączny staż dla wybranego profilu
  const { years, months } = useMemo(() => {
    const now = new Date();
    const totalMonths = jobs.reduce((sum, job) => {
      return sum + diffInMonths(parseDate(job.from, now), parseDate(job.to, now));
    }, 0);

    return {
      years: Math.floor(totalMonths / 12),
      months: totalMonths % 12,
    };
  }, [jobs]);

  // Grupowanie stanowisk po firmie
  const companyGroups: CompanyGroup[] = useMemo(() => {
    const now = new Date();
    const map = new Map<string, CompanyGroup>();

    for (const job of jobs) {
      const key = job.employerName.trim().toLowerCase();
      const jobMonths = diffInMonths(parseDate(job.from, now), parseDate(job.to, now));

      if (!map.has(key)) {
        map.set(key, {
          companyKey: key,
          employerName: job.employerName,
          logoLink: job.logoLink,
          link: job.link,
          location: job.location,
          totalMonths: jobMonths,
          roles: [job],
        });
      } else {
        const existing = map.get(key)!;

        existing.totalMonths += jobMonths;
        existing.roles.push(job);

        if (!existing.logoLink && job.logoLink) {
          existing.logoLink = job.logoLink;
        }

        if (!existing.location && job.location) {
          existing.location = job.location;
        }
      }
    }
console.log(Array.from(map.values()));
    return Array.from(map.values());
  }, [jobs]);

  return (
    <section className="w-full max-w-[90rem] flex flex-col items-start">
      <div className="w-full text-left mb-[3rem]">
        <h2 className="text-[3.5rem] font-bold text-font-main">
          {t("headers.experience")}
        </h2>

        <div className="w-[6rem] h-[4px] bg-accent mt-2 rounded-full" />

        <div className="mt-4 flex items-end justify-end gap-3 text-[1.5rem] text-neutral-400 mr-[2rem] md:mr-[100px]">
          <span>Total</span>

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

          <span>years of experience</span>
        </div>
      </div>

      {/* Lista firm i stanowisk */}
      {hasExperience ? (
        <div className="w-full flex flex-col gap-[4.5rem]">
          {companyGroups.map((company) => {
            const initial = company.employerName.trim().charAt(0).toUpperCase() || "?";
            const formattedDuration = formatDuration(company.totalMonths);

            return (
              <div
                key={`${activeProfile}-${company.companyKey}`}
                className="w-full flex flex-col gap-[2rem] pb-[3.5rem] border-b border-white/10 last:border-b-0"
              >
                {/* Nagłówek */}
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

                {/* Pionowa oś czasu z stanowiskami */}
                <div className="relative pl-[2.8rem] ml-[2.7rem] border-l-2 border-white/15 flex flex-col gap-[3.5rem]">
                  {company.roles.map((role) => {
                    const roleKey = `${activeProfile}-${role.name}`;
                    const isExpanded = !!expandedRoles[roleKey];
                    const totalDuties = role.duties || 0;
                    const hasMoreDuties = totalDuties > PREVIEW_DUTIES_COUNT;
                    const visibleCount = isExpanded
                      ? totalDuties
                      : Math.min(totalDuties, PREVIEW_DUTIES_COUNT);

                    const dutyIndices = Array.from({ length: visibleCount }, (_, idx) => idx);

                    return (
                      <div key={roleKey} className="relative flex flex-col gap-[1.2rem]">
                        {/* Kropka na osi czasu */}
                        <span
                          aria-hidden="true"
                          className="w-[1.2rem] h-[1.2rem] rounded-full bg-accent ring-4 ring-accent/20 absolute -left-[3.45rem] top-[0.65rem]"
                        />

                        {/* Tytuł stanowiska i metadane */}
                        <div>
                          <h4 className="text-[1.85rem] font-semibold text-font-main leading-snug">
                            {t(`${role.name}.position`)}
                          </h4>

                          {role.employmentType && (
                            <p className="text-[1.4rem] text-font-third">
                              {role.employmentType}
                            </p>
                          )}

                          <p className="text-font-third font-mono text-[1.35rem] mt-0.5 italic">
                            {t(`${role.name}.from`)} – {t(`${role.name}.to`)}
                          </p>

                          {role.location && (
                            <p className="text-[1.35rem] text-font-third/80 mt-0.5">
                              {role.location}
                            </p>
                          )}
                        </div>

                        {/* Punktacja obowiązków */}
                        {totalDuties > 0 && (
                          <div className="mt-1 flex flex-col items-start gap-3">
                            <ul className="flex flex-col gap-3 w-full">
                              {dutyIndices.map((index) => (
                                <li
                                  key={index}
                                  className="flex items-start gap-3.5 group"
                                >
                                  <VscDebugBreakpointFunction
                                    className="text-accent mt-1.5 shrink-0"
                                    size={17}
                                  />
                                  <motion.p
                                    variants={textMotion}
                                    initial="rest"
                                    whileHover="hover"
                                    className="text-[1.5rem] text-font-third leading-[1.45] cursor-default"
                                  >
                                    {t(`${role.name}.duties.duty${index + 1}`)}
                                  </motion.p>
                                </li>
                              ))}
                            </ul>

                            <AnimatePresence initial={false}>
                              {isExpanded && totalDuties > PREVIEW_DUTIES_COUNT && (
                                <motion.ul
                                  variants={listVariants}
                                  initial="hidden"
                                  animate="visible"
                                  exit="exit"
                                  className="flex flex-col gap-3 w-full"
                                >
                                  {Array.from(
                                    { length: totalDuties - PREVIEW_DUTIES_COUNT },
                                    (_, idx) => idx + PREVIEW_DUTIES_COUNT
                                  ).map((index) => (
                                    <li
                                      key={index}
                                      className="flex items-start gap-3.5 group"
                                    >
                                      <VscDebugBreakpointFunction
                                        className="text-accent mt-1.5 shrink-0"
                                        size={17}
                                      />
                                      <motion.p
                                        variants={textMotion}
                                        initial="rest"
                                        whileHover="hover"
                                        className="text-[1.5rem] text-font-third leading-[1.45] cursor-default"
                                      >
                                        {t(`${role.name}.duties.duty${index + 1}`)}
                                      </motion.p>
                                    </li>
                                  ))}
                                </motion.ul>
                              )}
                            </AnimatePresence>

                            {hasMoreDuties && (
                              <button
                                type="button"
                                onClick={() => toggleRoleExpand(roleKey)}
                                className="text-[1.4rem] font-medium text-accent hover:underline mt-1 cursor-pointer"
                              >
                                {isExpanded ? "less" : "more"}
                              </button>
                            )}
                          </div>
                        )}

                        {/* Technologie */}
                        { role.techStack?.column01  && (
                          <div className="mt-5">
                            <p className="text-[1.4rem] font-bold uppercase tracking-widest text-font-main mb-4 opacity-70">
                              {t("headers.usedTech")}
                            </p>
                            <div className="flex gap-[2rem] md:gap-[8rem]">
                              {[
                                role.techStack.column01,
                                role.techStack?.column02 ?? [],
                                role.techStack?.column03 ?? [],
                              ].map((column, colIdx) => (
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
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* EMPTY STATE */
        <div className="w-full flex flex-col items-center justify-center py-[10rem] border border-dashed border-white/10 rounded-[20px] bg-white/5">
          <p className="text-font-third text-[1.8rem] text-center italic">
            {t("noExperienceYet") ||
              "Currently building experience in this field. Stay tuned!"}
          </p>
        </div>
      )}
    </section>
  );
};