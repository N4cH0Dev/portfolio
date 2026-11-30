"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { useRef } from "react";
import { MotionReveal } from "@/components/ui/MotionReveal";

export type TimelineRole = {
  id: string;
  company: string;
  location: string;
  kindLabel: string;
  role: string;
  period: string;
  summary: string;
  highlights: string[];
  stack: readonly string[];
};

export function ExperienceTimeline({ roles }: { roles: TimelineRole[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start 78%", "end 62%"],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <div ref={trackRef} className="relative pl-lg sm:pl-xl">
      {/* Static architectural track */}
      <div
        aria-hidden="true"
        className="absolute top-2 bottom-2 left-[5px] w-px bg-rule"
      />

      {/* Scroll-linked GPU scaleY progress bar */}
      {!reduce ? (
        <motion.div
          aria-hidden="true"
          style={{ scaleY, transformOrigin: "top" }}
          className="absolute top-2 bottom-2 left-[4.5px] w-[2px] bg-accent"
        />
      ) : null}

      <ol className="flex flex-col gap-xl">
        {roles.map((item, idx) => (
          <li key={item.id} className="relative">
            {/* Milestone marker */}
            <span
              aria-hidden="true"
              className="absolute top-1.5 -left-lg size-3 rounded-full border-2 border-accent bg-paper sm:-left-xl"
            />

            <MotionReveal delay={idx * 0.04}>
              <article className="border-b border-rule pb-xl last:border-b-0">
                <div className="flex flex-wrap items-baseline justify-between gap-x-md gap-y-2xs">
                  <div className="flex flex-wrap items-baseline gap-x-sm gap-y-3xs">
                    <h3 className="text-title">{item.company}</h3>
                    <span className="text-sm text-muted">{item.location}</span>
                  </div>

                  <time className="font-mono num text-xs text-muted sm:text-sm">
                    {item.period}
                  </time>
                </div>

                <div className="mt-xs flex flex-wrap items-center gap-sm">
                  <p className="text-md font-medium text-accent">{item.role}</p>
                  <span className="rounded-control bg-paper-2 px-xs py-3xs text-xs text-ink-2">
                    {item.kindLabel}
                  </span>
                </div>

                <p className="mt-sm max-w-[62ch] text-md text-ink-2">
                  {item.summary}
                </p>

                <ul className="mt-md flex flex-col gap-xs">
                  {item.highlights.map((line) => (
                    <li
                      key={line}
                      className="grid grid-cols-[0.75rem_minmax(0,1fr)] gap-xs text-sm text-ink-2"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2.5 h-px w-2 bg-edge"
                      />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>

                <ul className="mt-md flex flex-wrap gap-2xs">
                  {item.stack.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-control bg-paper-2 px-sm py-3xs font-mono text-xs text-ink-2"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </article>
            </MotionReveal>
          </li>
        ))}
      </ol>
    </div>
  );
}
