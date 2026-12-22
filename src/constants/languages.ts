import type { Locale } from "@/routing";

interface Language {
  label: string;
  flagSrc: string;
}

const FLAGS_URL = "https://purecatamphetamine.github.io/country-flag-icons/3x2";

export const languages: Record<Locale, Language> = {
  pl: { label: "Polski", flagSrc: `${FLAGS_URL}/PL.svg` },
  en: { label: "English", flagSrc: `${FLAGS_URL}/GB.svg` },
  de: { label: "Deutsch", flagSrc: `${FLAGS_URL}/DE.svg` },
};
