"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useId, useState } from "react";
import type { Locale } from "@/i18n/routing";
import { cn } from "@/lib/cn";
import { ProjectIntake } from "./ProjectIntake";
import type { ContactCopy } from "./ProjectIntake.types";
import { RecruiterPanel } from "./RecruiterPanel";

export type ContactTabKey = "clients" | "recruiters";

const tabKeys: readonly ContactTabKey[] = ["clients", "recruiters"];

function parseTabParam(): ContactTabKey | null {
  if (typeof window === "undefined") return null;
  const tab = new URLSearchParams(window.location.search).get("tab");
  return tab === "clients" || tab === "recruiters" ? tab : null;
}

export function ContactTabs({
  locale,
  copy,
}: {
  locale: Locale;
  copy: ContactCopy;
}) {
  const [active, setActive] = useState<ContactTabKey>("clients");
  const reduce = useReducedMotion();
  const baseId = useId();

  useEffect(() => {
    const initialFromUrl = parseTabParam();
    if (initialFromUrl) {
      // Sync optional deep-link tab selection (?tab=recruiters) after mount.
      queueMicrotask(() => setActive(initialFromUrl));
    }

    function handleCustomTabEvent(event: Event) {
      const detail = (event as CustomEvent<string>).detail;
      if (detail === "clients" || detail === "recruiters") {
        setActive(detail);
      }
    }

    window.addEventListener("portfolio:contact-tab", handleCustomTabEvent);
    return () => {
      window.removeEventListener("portfolio:contact-tab", handleCustomTabEvent);
    };
  }, []);

  function handleKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    let nextIndex: number | null = null;
    const currentIndex = tabKeys.indexOf(active);

    if (event.key === "ArrowRight") {
      nextIndex = (currentIndex + 1) % tabKeys.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (currentIndex - 1 + tabKeys.length) % tabKeys.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = tabKeys.length - 1;
    }

    if (nextIndex === null) return;
    event.preventDefault();
    const nextKey = tabKeys[nextIndex];
    setActive(nextKey);
    document.getElementById(`${baseId}-tab-${nextKey}`)?.focus();
  }

  return (
    <div className="rounded-card border border-rule bg-paper p-md sm:p-xl dark:bg-paper-3">
      {/* Segmented dual-audience tabs with spring shared indicator */}
      <div
        role="tablist"
        aria-label={copy.tabsLabel}
        onKeyDown={handleKeyDown}
        className="grid grid-cols-1 gap-2xs rounded-control bg-paper-2 p-2xs sm:grid-cols-2 dark:bg-paper"
      >
        {tabKeys.map((key) => {
          const isSelected = active === key;
          return (
            <button
              key={key}
              id={`${baseId}-tab-${key}`}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls={`${baseId}-panel-${key}`}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => setActive(key)}
              className={cn(
                "relative min-h-12 rounded-control px-md py-xs text-center text-sm font-medium transition-colors duration-(--dur-micro)",
                isSelected ? "text-ink" : "text-ink-2 hover:text-ink",
              )}
            >
              {isSelected ? (
                <motion.span
                  layoutId={`${baseId}-contact-tab-pill`}
                  transition={
                    reduce
                      ? { duration: 0 }
                      : { type: "spring", duration: 0.36, bounce: 0.12 }
                  }
                  className="absolute inset-0 rounded-control bg-paper dark:bg-paper-3"
                />
              ) : null}
              <span className="relative z-(--z-base)">{copy.tabs[key]}</span>
            </button>
          );
        })}
      </div>

      {/* Active tab panel */}
      <div
        id={`${baseId}-panel-${active}`}
        role="tabpanel"
        aria-labelledby={`${baseId}-tab-${active}`}
        className="mt-xl"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active}
            initial={reduce ? { opacity: 1 } : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -4 }}
            transition={{
              duration: reduce ? 0.08 : 0.18,
              ease: [0.23, 1, 0.32, 1],
            }}
          >
            {active === "clients" ? (
              <ProjectIntake locale={locale} copy={copy.intake} />
            ) : (
              <RecruiterPanel locale={locale} copy={copy.recruiter} />
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
