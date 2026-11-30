"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useId, useState } from "react";
import { cn } from "@/lib/cn";

export type BlueprintLayer = {
  index: string;
  title: string;
  detail: string;
  tech: string[];
};

export type BlueprintMode = {
  label: string;
  summary: string;
  layers: BlueprintLayer[];
};

export type SystemBlueprintCopy = {
  ariaLabel: string;
  tabsLabel: string;
  modes: {
    enterprise: BlueprintMode;
    fullstack: BlueprintMode;
  };
};

type ModeKey = keyof SystemBlueprintCopy["modes"];

const modeKeys: ModeKey[] = ["enterprise", "fullstack"];

export function SystemBlueprint({ copy }: { copy: SystemBlueprintCopy }) {
  const [active, setActive] = useState<ModeKey>("enterprise");
  const reduce = useReducedMotion();
  const baseId = useId();

  const current = copy.modes[active];

  function handleKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const index = modeKeys.indexOf(active);
    const nextIndex =
      event.key === "ArrowRight"
        ? (index + 1) % modeKeys.length
        : (index - 1 + modeKeys.length) % modeKeys.length;
    const nextKey = modeKeys[nextIndex];
    setActive(nextKey);
    document.getElementById(`${baseId}-tab-${nextKey}`)?.focus();
  }

  return (
    <aside
      aria-label={copy.ariaLabel}
      className="rounded-card border border-rule bg-paper-2 p-md sm:p-lg"
    >
      {/* Segmented switcher with spring shared layout indicator */}
      <div
        role="tablist"
        aria-label={copy.tabsLabel}
        onKeyDown={handleKeyDown}
        className="grid grid-cols-2 gap-2xs rounded-control bg-paper-3 p-2xs dark:bg-paper"
      >
        {modeKeys.map((key) => {
          const isSelected = active === key;
          return (
            <button
              key={key}
              id={`${baseId}-tab-${key}`}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls={`${baseId}-panel`}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => setActive(key)}
              className={cn(
                "relative min-h-11 rounded-control px-sm py-xs text-center text-xs font-medium transition-colors duration-(--dur-micro) sm:text-sm",
                isSelected ? "text-ink" : "text-ink-2 hover:text-ink",
              )}
            >
              {isSelected ? (
                <motion.span
                  layoutId={`${baseId}-indicator`}
                  transition={
                    reduce
                      ? { duration: 0 }
                      : { type: "spring", duration: 0.36, bounce: 0.12 }
                  }
                  className="absolute inset-0 rounded-control bg-paper dark:bg-paper-3"
                />
              ) : null}
              <span className="relative z-(--z-base)">
                {copy.modes[key].label}
              </span>
            </button>
          );
        })}
      </div>

      {/* 3-layer architectural diagram */}
      <div
        id={`${baseId}-panel`}
        role="tabpanel"
        aria-labelledby={`${baseId}-tab-${active}`}
        className="mt-md"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active}
            initial={
              reduce
                ? { opacity: 1 }
                : { opacity: 0, y: 5, filter: "blur(2px)" }
            }
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={
              reduce
                ? { opacity: 0 }
                : { opacity: 0, y: -4, filter: "blur(2px)" }
            }
            transition={{
              duration: reduce ? 0.08 : 0.2,
              ease: [0.23, 1, 0.32, 1],
            }}
          >
            <p className="text-sm text-ink-2">{current.summary}</p>

            <ol className="mt-md flex flex-col">
              {current.layers.map((layer, index) => {
                const isLast = index === current.layers.length - 1;
                return (
                  <li
                    key={layer.index}
                    className="relative grid grid-cols-[2rem_minmax(0,1fr)] gap-sm pb-md last:pb-0"
                  >
                    {/* Vertical architectural connector between layers */}
                    <div className="flex flex-col items-center">
                      <span
                        aria-hidden="true"
                        className="font-mono num grid size-7 place-items-center rounded-control bg-paper text-xs font-medium text-accent dark:bg-paper-3"
                      >
                        {layer.index}
                      </span>
                      {!isLast ? (
                        <span
                          aria-hidden="true"
                          className="mt-2xs w-px flex-1 bg-rule"
                        />
                      ) : null}
                    </div>

                    <div
                      className={cn(
                        "min-w-0 pb-xs",
                        !isLast && "border-b border-rule pb-md",
                      )}
                    >
                      <p className="font-display text-md font-bold text-ink">
                        {layer.title}
                      </p>
                      <p className="mt-3xs text-sm text-ink-2">
                        {layer.detail}
                      </p>
                      <ul className="mt-xs flex flex-wrap gap-2xs">
                        {layer.tech.map((item) => (
                          <li
                            key={item}
                            className="rounded-control bg-paper-3 px-xs py-3xs font-mono text-xs text-ink-2"
                          >
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </li>
                );
              })}
            </ol>
          </motion.div>
        </AnimatePresence>
      </div>
    </aside>
  );
}
