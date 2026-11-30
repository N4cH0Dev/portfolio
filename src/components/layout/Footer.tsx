import { getTranslations } from "next-intl/server";
import { profile } from "@/data/profile";
import type { Locale } from "@/i18n/routing";

const linkClass =
  "text-md text-ink-2 underline decoration-transparent transition-[color,text-decoration-color] duration-(--dur-micro) hover:text-ink hover:decoration-current";

export async function Footer({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "Footer" });
  const { contact, location } = profile;

  return (
    <footer className="border-t border-rule bg-paper-2">
      <div className="wrap grid gap-xl py-2xl md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] md:gap-(--gap-columns)">
        <div className="flex flex-col gap-sm">
          <p className="font-display text-lg font-bold tracking-[-0.015em] text-ink">
            {profile.name}
          </p>
          <p className="max-w-[40ch] text-md text-ink-2">{t("tagline")}</p>
          <p className="text-sm text-muted">
            <span className="sr-only">{t("locationLabel")}: </span>
            {location.city}, {location.region}, {location.country}
          </p>
        </div>

        <nav aria-label={t("linksLabel")}>
          <ul className="flex flex-col gap-xs">
            <li>
              <a href={`mailto:${contact.email}`} className={linkClass}>
                {t("email")}
              </a>
            </li>
            <li>
              <a
                href={contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                {t("linkedin")}
              </a>
            </li>
            <li>
              <a
                href={contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                {t("github")}
              </a>
            </li>
            <li>
              <a href={profile.cv[locale]} download className={linkClass}>
                {t("cv")}
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}
