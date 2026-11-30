import { Download } from "lucide-react";
import { getMessages, getTranslations } from "next-intl/server";
import type { CSSProperties } from "react";
import { SystemBlueprint } from "@/components/sections/SystemBlueprint";
import { ArchitecturalBackdrop } from "@/components/ui/ArchitecturalBackdrop";
import { buttonClasses } from "@/components/ui/Button";
import { StatusChip } from "@/components/ui/StatusChip";
import { profile } from "@/data/profile";
import type { Messages } from "@/i18n/messages";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";

const delayStyle = (ms: number): CSSProperties =>
  ({ "--delay": `${ms}ms` }) as CSSProperties;

export async function HeroSection({ locale }: { locale: Locale }) {
  const [t, messages] = await Promise.all([
    getTranslations({ locale, namespace: "Hero" }),
    getMessages({ locale }),
  ]);
  const blueprintCopy = (messages as Messages).Hero.blueprint;

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden"
    >
      <ArchitecturalBackdrop />

      <div className="wrap relative z-(--z-base) flex flex-col justify-center py-xl lg:min-h-[calc(100svh-var(--header-h))] lg:max-h-[820px] lg:py-xl">
        <div className="grid grid-cols-1 items-center gap-xl lg:grid-cols-12 lg:gap-(--gap-columns)">
          {/* Left column: Identity + Value proposition + CTAs + Verifiable credentials */}
          <div className="hero-wave flex flex-col lg:col-span-7">
            <div style={delayStyle(0)} className="flex flex-col gap-sm">
              <StatusChip>{t("availability")}</StatusChip>

              <p className="flex flex-col gap-3xs text-sm text-ink-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-sm">
                <span className="font-medium text-ink">
                  {t("identityName")}
                </span>
                <span
                  aria-hidden="true"
                  className="hidden h-3.5 w-px bg-rule sm:inline-block"
                />
                <span>{t("identityRole")}</span>
              </p>
            </div>

            <h1
              id="hero-heading"
              style={delayStyle(0)}
              className="mt-md max-w-[20ch] text-2xl leading-[1.06] tracking-[-0.03em] sm:text-3xl lg:text-display-s"
            >
              {t("headline")}
            </h1>

            <p
              style={delayStyle(70)}
              className="mt-md max-w-[56ch] text-md text-ink-2 sm:text-lead"
            >
              {t("lede")}
            </p>

            <div
              style={delayStyle(130)}
              className="mt-lg flex flex-wrap items-center gap-sm sm:gap-md"
            >
              <Link
                href="/#contact"
                className={buttonClasses({ variant: "primary" })}
              >
                {t("primaryCta")}
              </Link>

              <a
                href={profile.cv[locale]}
                download
                className={buttonClasses({ variant: "secondary" })}
              >
                <Download size={16} strokeWidth={1.75} aria-hidden="true" />
                <span>{t("secondaryCta")}</span>
              </a>

              <Link
                href="/#experience"
                className={buttonClasses({ variant: "ghost" })}
              >
                {t("experienceLink")}
              </Link>
            </div>

            {/* Verifiable credentials ledger above the fold */}
            <div
              style={delayStyle(180)}
              className="mt-xl border-t border-rule pt-md"
            >
              <dl
                aria-label={t("specLabel")}
                className="grid grid-cols-1 gap-md sm:grid-cols-3 sm:gap-0"
              >
                <div className="sm:pr-md">
                  <dt className="text-xs text-muted">
                    {t("specs.educationLabel")}
                  </dt>
                  <dd className="mt-3xs text-sm font-medium text-ink">
                    {t("specs.educationValue")}
                  </dd>
                  <dd className="mt-3xs text-xs text-ink-2">
                    {t("specs.educationDetail")}
                  </dd>
                </div>

                <div className="border-t border-rule pt-sm sm:border-t-0 sm:border-l sm:px-md sm:pt-0">
                  <dt className="text-xs text-muted">
                    {t("specs.certificationsLabel")}
                  </dt>
                  <dd className="mt-3xs text-sm font-medium text-ink">
                    {t("specs.certificationsValue")}
                  </dd>
                  <dd className="mt-3xs font-mono num text-xs text-ink-2">
                    {t("specs.certificationsDetail")}
                  </dd>
                </div>

                <div className="border-t border-rule pt-sm sm:border-t-0 sm:border-l sm:pl-md sm:pt-0">
                  <dt className="text-xs text-muted">
                    {t("specs.focusLabel")}
                  </dt>
                  <dd className="mt-3xs text-sm font-medium text-ink">
                    {t("specs.focusValue")}
                  </dd>
                  <dd className="mt-3xs text-xs text-ink-2">
                    {t("specs.focusDetail")}
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          {/* Right column: Interactive Enterprise / Full-Stack architectural blueprint */}
          <div className="hero-wave lg:col-span-5">
            <div style={delayStyle(110)}>
              <SystemBlueprint copy={blueprintCopy} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
