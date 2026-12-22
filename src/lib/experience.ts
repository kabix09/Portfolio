import type { CompanyGroup, Duration, Job, MessageKey } from "@/types";

const MONTHS_IN_YEAR = 12;

const toMonthIndex = (date: Date) => date.getFullYear() * MONTHS_IN_YEAR + date.getMonth();

const getJobMonths = ({ from, to }: Job, now: Date): number => {
  const end = to === "Present" ? now : new Date(to);
  return Math.max(0, toMonthIndex(end) - toMonthIndex(new Date(from)) + 1);
};

export const toDuration = (totalMonths: number): Duration => ({
  years: Math.floor(totalMonths / MONTHS_IN_YEAR),
  months: totalMonths % MONTHS_IN_YEAR,
});

/** Łączny staż ze wszystkich stanowisk */
export const getTotalExperience = (jobs: readonly Job[], now = new Date()): Duration =>
  toDuration(jobs.reduce((sum, job) => sum + getJobMonths(job, now), 0));

/** Grupuje stanowiska po firmie, zachowując kolejność z danych */
export const groupJobsByCompany = (
  jobs: readonly Job[],
  now = new Date()
): CompanyGroup[] => {
  const groups = new Map<string, CompanyGroup>();

  for (const job of jobs) {
    const companyKey = job.employerName.trim().toLowerCase();
    const months = getJobMonths(job, now);
    const group = groups.get(companyKey);

    if (group) {
      group.totalMonths += months;
      group.roles.push(job);
      group.logoLink ||= job.logoLink;
      group.location ||= job.location;
    } else {
      groups.set(companyKey, {
        companyKey,
        employerName: job.employerName,
        link: job.link,
        logoLink: job.logoLink,
        location: job.location,
        totalMonths: months,
        roles: [job],
      });
    }
  }

  return [...groups.values()];
};

/** Klucze tłumaczeń obowiązków: duty1..dutyN */
export const getDutyKeys = ({ id, duties }: Job): MessageKey<"sections.experience">[] =>
  Array.from(
    { length: duties },
    // Liczba obowiązków pochodzi z danych, więc TS nie może sprawdzić numeru
    (_, index) => `${id}.duties.duty${index + 1}` as MessageKey<"sections.experience">
  );
