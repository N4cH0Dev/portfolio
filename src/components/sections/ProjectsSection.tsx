import { getTranslations } from "next-intl/server";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { profile } from "@/data/profile";
import type { Locale } from "@/i18n/routing";

export async function ProjectsSection({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "Projects" });

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-t border-rule bg-paper-2 py-(--section-gap-s)"
    >
      <div className="wrap">
        <MotionReveal>
          <SectionHeading
            id="projects-heading"
            title={t("heading")}
            intro={t("intro")}
          />
        </MotionReveal>

        <ol className="mt-xl grid grid-cols-1 gap-lg lg:grid-cols-2">
          {profile.projects.map((project, idx) => (
            <li key={project.id} className="flex">
              <MotionReveal delay={idx * 0.05} className="flex w-full">
                <SpotlightCard
                  as="article"
                  className="flex w-full flex-col rounded-card border border-rule bg-paper p-lg transition-[border-color] duration-(--dur-short) hover:border-edge sm:p-xl"
                >
                  <div className="flex h-full flex-col">
                    <div className="flex flex-wrap items-center justify-between gap-xs">
                      <div className="flex items-center gap-sm">
                        <span
                          aria-hidden="true"
                          className="font-mono num text-sm font-medium text-muted"
                        >
                          {project.index}
                        </span>
                        <span className="text-xs font-medium text-accent">
                          {t(`items.${project.id}.category`)}
                        </span>
                      </div>

                      <div className="flex items-center gap-xs text-xs text-muted">
                        <span className="font-medium text-ink-2">
                          {project.client}
                        </span>
                        <span aria-hidden="true" className="h-3 w-px bg-rule" />
                        <span className="font-mono num">{project.period}</span>
                      </div>
                    </div>

                    <h3 className="mt-sm text-title">
                      {t(`items.${project.id}.title`)}
                    </h3>

                    <dl className="mt-md flex flex-1 flex-col gap-md border-t border-rule pt-md">
                      <div>
                        <dt className="text-xs font-medium text-muted">
                          {t("labels.challenge")}
                        </dt>
                        <dd className="mt-2xs text-sm text-ink-2">
                          {t(`items.${project.id}.challenge`)}
                        </dd>
                      </div>

                      <div>
                        <dt className="text-xs font-medium text-muted">
                          {t("labels.architecture")}
                        </dt>
                        <dd className="mt-2xs text-sm text-ink-2">
                          {t(`items.${project.id}.architecture`)}
                        </dd>
                      </div>
                    </dl>

                    <div className="mt-lg border-t border-rule pt-md">
                      <p className="sr-only">{t("labels.stack")}</p>
                      <ul className="flex flex-wrap gap-2xs">
                        {project.stack.map((tech) => (
                          <li
                            key={tech}
                            className="rounded-control bg-paper-2 px-sm py-3xs font-mono text-xs text-ink-2 dark:bg-paper-3"
                          >
                            {tech}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </SpotlightCard>
              </MotionReveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
