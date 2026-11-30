import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["es", "en"],
  // Spanish browsers (es-AR, es-ES, es-MX, ...) match "es"; all other languages fall back to "en".
  defaultLocale: "en",
  // Always /es or /en: shareable, crawlable, and no ambiguity about the active language.
  localePrefix: "always",
});

export type Locale = (typeof routing.locales)[number];

/** BCP-47 / Open Graph locale for each supported language. */
export const ogLocale: Record<Locale, string> = {
  es: "es_AR",
  en: "en_US",
};
