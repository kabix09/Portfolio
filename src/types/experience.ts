import type { Messages } from "next-intl";

type ExperienceMessages = Messages["sections"]["experience"];

/** Stanowiska opisane w messages/*.json (sections.experience.<id>) */
export type JobId = Exclude<keyof ExperienceMessages, "headers" | "labels" | "noExperienceYet">;

export type IsoDate = `${number}-${number}-${number}`;

/** Trzy kolumny technologii wyświetlane obok siebie */
export type TechColumns = readonly [
  readonly string[],
  readonly string[],
  readonly string[],
];

export interface Job {
  id: JobId;
  employerName: string;
  link?: string;
  logoLink?: string;
  location?: string;
  employmentType?: string;
  from: IsoDate;
  to: IsoDate | "Present";
  /** Liczba obowiązków opisanych w tłumaczeniach (duty1..dutyN) */
  duties: number;
  techStack?: TechColumns;
}

/** Stanowiska u jednego pracodawcy */
export interface CompanyGroup {
  companyKey: string;
  employerName: string;
  link?: string;
  logoLink?: string;
  location?: string;
  totalMonths: number;
  roles: Job[];
}

export interface Duration {
  years: number;
  months: number;
}
