import { defineRouting } from "next-intl/routing";

// Jedyne źródło prawdy o językach — korzystają z niego middleware, nawigacja, i18n i layout
export const routing = defineRouting({
  locales: ["pl", "en", "de"],
  defaultLocale: "pl",
  // Wymuś prefiks języka zawsze (np. /pl/about)
  localePrefix: "always",
});

export type Locale = (typeof routing.locales)[number];
