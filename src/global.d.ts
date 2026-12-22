import type messages from "../messages/en.json";
import type { Locale as AppLocale } from "./routing";

/**
 * Pomija tablice (np. projects.pmi.Responsibilities): metody tablic trafiałyby do
 * kluczy tłumaczeń i wyłączały ich sprawdzanie w całej przestrzeni nazw.
 */
type TranslatableMessages<T> = {
  [K in keyof T as T[K] extends readonly unknown[] ? never : K]: T[K] extends string
    ? T[K]
    : TranslatableMessages<T[K]>;
};

// Dzięki temu useTranslations() sprawdza klucze tłumaczeń podczas kompilacji
declare module "next-intl" {
  interface AppConfig {
    Locale: AppLocale;
    Messages: TranslatableMessages<typeof messages>;
  }
}
