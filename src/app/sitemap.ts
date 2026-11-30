import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { siteUrl } from "@/lib/site";

// `lastModified` is intentionally omitted: a build-time `new Date()` would claim a
// freshness the content does not have, and it is not allowed in cached routes.
export default function sitemap(): MetadataRoute.Sitemap {
  const languages: Record<string, string> = {
    ...Object.fromEntries(
      routing.locales.map((locale) => [locale, `${siteUrl}/${locale}`]),
    ),
    "x-default": `${siteUrl}/${routing.defaultLocale}`,
  };

  return routing.locales.map((locale) => ({
    url: `${siteUrl}/${locale}`,
    changeFrequency: "monthly",
    priority: 1,
    alternates: { languages },
  }));
}
