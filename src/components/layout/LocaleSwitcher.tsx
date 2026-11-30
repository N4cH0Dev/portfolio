"use client";

import { useLocale, useTranslations } from "next-intl";
import { usePathname } from "@/i18n/navigation";
import { type Locale, routing } from "@/i18n/routing";
import { cn } from "@/lib/cn";

export function LocaleSwitcher() {
  const t = useTranslations("Header");
  const current = useLocale();
  const pathname = usePathname();

  function buildTargetHref(locale: Locale, hash = "") {
    const cleanPath = pathname === "/" ? "" : pathname;
    return `/${locale}${cleanPath}${hash}`;
  }

  function handleClick(
    event: React.MouseEvent<HTMLAnchorElement>,
    locale: Locale,
  ) {
    // Let modified clicks (new tab/window) use the native href.
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (locale === current) return;

    // Keep only a valid section anchor when switching root [locale] layouts.
    const rawHash = window.location.hash;
    const safeHash = /^#[a-zA-Z0-9_-]+$/.test(rawHash) ? rawHash : "";
    window.location.assign(buildTargetHref(locale, safeHash));
  }

  return (
    <div
      role="group"
      aria-label={t("localeSwitcherLabel")}
      className="flex items-center"
    >
      {routing.locales.map((locale, index) => {
        const active = locale === current;
        return (
          <span key={locale} className="flex items-center">
            {index > 0 && (
              <span aria-hidden className="h-4 w-px bg-rule" />
            )}
            <a
              href={buildTargetHref(locale)}
              lang={locale}
              hrefLang={locale}
              aria-current={active ? "true" : undefined}
              aria-label={t(`localeNames.${locale}`)}
              onClick={(event) => handleClick(event, locale)}
              className={cn(
                "flex min-h-11 min-w-11 items-center justify-center rounded-control px-xs text-sm transition-[color,transform] duration-(--dur-micro) active:scale-[0.97]",
                active
                  ? "font-medium text-ink"
                  : "text-muted hover:text-ink",
              )}
            >
              {locale.toUpperCase()}
            </a>
          </span>
        );
      })}
    </div>
  );
}
