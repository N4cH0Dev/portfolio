import { Code2, Cpu, Database, Layers } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { profile } from "@/data/profile";
import type { Locale } from "@/i18n/routing";

const stackGroups = [
  { key: "fullstack", Icon: Code2 },
  { key: "enterprise", Icon: Layers },
  { key: "dataArchitecture", Icon: Database },
  { key: "workflowAi", Icon: Cpu },
] as const;

export async function StackSection({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "Stack" });

  return (
    <section
      id="stack"
      aria-labelledby="stack-heading"
      className="border-t border-rule bg-paper py-(--section-gap-s)"
    >
      <div className="wrap grid grid-cols-1 gap-xl lg:grid-cols-12 lg:gap-(--gap-columns)">
        <div className="lg:col-span-4">
          <MotionReveal>
            <SectionHeading
              id="stack-heading"
              title={t("heading")}
              intro={t("intro")}
            />
          </MotionReveal>
        </div>

        <div className="grid grid-cols-1 gap-xl md:grid-cols-2 lg:col-span-8">
          {stackGroups.map(({ key, Icon }, idx) => {
            const baseItems = profile.stack[key];
            const extraItems =
              key === "fullstack" || key === "dataArchitecture"
                ? (t.raw(`groups.${key}.extraItems`) as string[])
                : [];
            const items =
              key === "fullstack"
                ? [
                    ...baseItems.slice(0, 4),
                    ...extraItems,
                    ...baseItems.slice(4),
                  ]
                : [...baseItems, ...extraItems];

            return (
              <MotionReveal key={key} delay={idx * 0.05}>
                <div className="flex h-full flex-col border-t border-rule pt-lg">
                  <div className="flex items-center gap-xs">
                    <Icon
                      size={18}
                      strokeWidth={1.75}
                      aria-hidden="true"
                      className="text-accent"
                    />
                    <h3 className="text-lg font-bold text-ink">
                      {t(`groups.${key}.title`)}
                    </h3>
                  </div>

                  <p className="mt-xs text-sm text-ink-2">
                    {t(`groups.${key}.note`)}
                  </p>

                  <ul className="mt-md flex flex-wrap gap-xs">
                    {items.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-control bg-paper-2 px-sm py-2xs text-sm text-ink"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>
              </MotionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
