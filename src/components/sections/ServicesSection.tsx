import { Code2, Layers, Workflow } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";

const pillars = [
  { key: "fullstack", index: "01", Icon: Code2 },
  { key: "genexus", index: "02", Icon: Layers },
  { key: "integrations", index: "03", Icon: Workflow },
] as const;

export async function ServicesSection({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "Services" });

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="border-t border-rule bg-paper-2 py-(--section-gap-s)"
    >
      <div className="wrap grid grid-cols-1 gap-xl lg:grid-cols-12 lg:gap-(--gap-columns)">
        <div className="lg:col-span-4">
          <MotionReveal>
            <SectionHeading
              id="services-heading"
              title={t("heading")}
              intro={t("intro")}
            />
          </MotionReveal>
        </div>

        <div className="lg:col-span-8">
          <ol className="border-t border-rule">
            {pillars.map(({ key, index, Icon }, idx) => {
              const scope = t.raw(`pillars.${key}.scope`) as string[];

              return (
                <li key={key} className="border-b border-rule">
                  <MotionReveal delay={idx * 0.05}>
                    <SpotlightCard className="-mx-sm rounded-card px-sm py-xl transition-colors duration-(--dur-short)">
                      <div className="grid grid-cols-1 gap-sm sm:grid-cols-[3rem_minmax(0,1fr)] sm:gap-lg">
                        <span
                          aria-hidden="true"
                          className="font-mono num pt-2xs text-sm font-medium text-muted"
                        >
                          {index}
                        </span>

                        <div className="min-w-0">
                          <div className="flex items-start gap-sm">
                            <Icon
                              size={20}
                              strokeWidth={1.75}
                              aria-hidden="true"
                              className="mt-2xs text-accent"
                            />
                            <h3 className="text-title">
                              {t(`pillars.${key}.title`)}
                            </h3>
                          </div>

                          <p className="mt-sm max-w-[58ch] text-md text-ink-2">
                            {t(`pillars.${key}.description`)}
                          </p>

                          <ul className="mt-md flex flex-wrap gap-xs">
                            {scope.map((item) => (
                              <li
                                key={item}
                                className="rounded-control bg-paper-3 px-sm py-2xs text-xs text-ink-2"
                              >
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </SpotlightCard>
                  </MotionReveal>
                </li>
              );
            })}
          </ol>

          <MotionReveal delay={0.12}>
            <div className="mt-xl flex flex-col items-start justify-between gap-md sm:flex-row sm:items-center">
              <p className="max-w-[46ch] text-md text-ink-2">
                {t("closingPrompt")}
              </p>
              <Link
                href="/#contact"
                className="whitespace-nowrap text-md font-medium text-accent underline decoration-rule underline-offset-4 transition-[color,text-decoration-color] duration-(--dur-micro) hover:text-accent-hover hover:decoration-current"
              >
                {t("closingLink")}
              </Link>
            </div>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}
