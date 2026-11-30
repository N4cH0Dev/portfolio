import { Award, GraduationCap } from "lucide-react";
import { getTranslations } from "next-intl/server";
import {
  ExperienceTimeline,
  type TimelineRole,
} from "@/components/sections/ExperienceTimeline";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { profile } from "@/data/profile";
import type { Locale } from "@/i18n/routing";

export async function ExperienceSection({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "Experience" });

  const roles: TimelineRole[] = profile.experience.map((item) => ({
    id: item.id,
    company: item.company,
    location: item.location,
    kindLabel: t(`kindLabels.${item.kind}`),
    role: t(`roles.${item.id}.role`),
    period: t(`roles.${item.id}.period`),
    summary: t(`roles.${item.id}.summary`),
    highlights: t.raw(`roles.${item.id}.highlights`) as string[],
    stack: item.stack,
  }));

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-t border-rule bg-paper py-(--section-gap-s)"
    >
      <div className="wrap">
        <div className="grid grid-cols-1 gap-xl lg:grid-cols-12 lg:gap-(--gap-columns)">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-[calc(var(--header-h)+var(--space-xl))]">
              <MotionReveal>
                <SectionHeading
                  id="experience-heading"
                  title={t("heading")}
                  intro={t("intro")}
                />
              </MotionReveal>
            </div>
          </div>

          <div className="lg:col-span-8">
            <ExperienceTimeline roles={roles} />
          </div>
        </div>

        {/* Education & Certifications */}
        <MotionReveal delay={0.08}>
          <div className="mt-2xl border-t border-rule pt-2xl">
            <div className="grid grid-cols-1 gap-xl lg:grid-cols-12 lg:gap-(--gap-columns)">
              <div className="flex flex-col gap-md lg:col-span-4">
                <h3 className="text-xl font-bold text-ink">
                  {t("credentialsHeading")}
                </h3>
                <dl className="border-t border-rule pt-md">
                  <dt className="text-xs text-muted">{t("languagesLabel")}</dt>
                  <dd className="mt-3xs text-sm text-ink-2">
                    {t("languagesValue")}
                  </dd>
                </dl>
              </div>

              <div className="grid grid-cols-1 gap-lg md:grid-cols-2 lg:col-span-8">
                {/* UTN Education */}
                <div className="flex flex-col gap-md rounded-card border border-rule bg-paper-2 p-lg">
                  <div className="flex items-center gap-xs">
                    <GraduationCap
                      size={18}
                      strokeWidth={1.75}
                      aria-hidden="true"
                      className="text-accent"
                    />
                    <p className="text-sm font-medium text-ink">
                      {t("educationLabel")}
                    </p>
                  </div>

                  <ul className="flex flex-col divide-y divide-rule">
                    {profile.education.map((edu) => (
                      <li key={edu.id} className="py-md first:pt-0 last:pb-0">
                        <p className="font-display text-md font-bold text-ink">
                          {t(`educationItems.${edu.id}.degree`)}
                        </p>
                        <p className="mt-3xs font-mono num text-xs text-muted">
                          {t(`educationItems.${edu.id}.period`)}
                        </p>
                        <p className="mt-xs text-sm text-ink-2">
                          {t(`educationItems.${edu.id}.detail`)}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Official GeneXus Certifications */}
                <div className="flex flex-col gap-md rounded-card border border-rule bg-paper-2 p-lg">
                  <div className="flex items-center gap-xs">
                    <Award
                      size={18}
                      strokeWidth={1.75}
                      aria-hidden="true"
                      className="text-accent"
                    />
                    <p className="text-sm font-medium text-ink">
                      {t("certificationsLabel")}
                    </p>
                  </div>

                  <ul className="flex flex-col divide-y divide-rule">
                    {profile.certifications.map((cert) => (
                      <li
                        key={cert.id}
                        className="flex flex-col gap-2xs py-md first:pt-0 last:pb-0"
                      >
                        <p className="font-display text-md font-bold text-ink">
                          {cert.name}
                        </p>
                        <p className="text-xs text-ink-2">
                          <span>{t("credentialIdPrefix")}: </span>
                          <span className="font-mono num font-medium text-accent">
                            {cert.code}
                          </span>
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
