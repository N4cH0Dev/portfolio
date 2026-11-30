"use client";

import { Moon, Sun } from "lucide-react";
import { useTranslations } from "next-intl";
import { useSyncExternalStore } from "react";
import { useTheme } from "./ThemeProvider";

const subscribe = () => () => {};

export function ThemeToggle() {
  const t = useTranslations("Header");
  const { resolvedTheme, setTheme } = useTheme();
  // false on the server and during hydration, true afterwards: avoids a mismatch on aria-checked.
  const mounted = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  const isDark = mounted && resolvedTheme === "dark";

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label={t("themeToggleLabel")}
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="relative grid size-11 place-items-center rounded-control text-ink-2 transition-[color,transform] duration-(--dur-micro) hover:text-ink active:scale-[0.97]"
    >
      {/* Icon swap is pure CSS keyed on data-theme, so there is no flash and no hydration mismatch. */}
      <Moon
        aria-hidden
        size={20}
        strokeWidth={1.75}
        className="col-start-1 row-start-1 transition-[opacity,transform] duration-(--dur-short) dark:scale-90 dark:opacity-0"
      />
      <Sun
        aria-hidden
        size={20}
        strokeWidth={1.75}
        className="col-start-1 row-start-1 scale-90 opacity-0 transition-[opacity,transform] duration-(--dur-short) dark:scale-100 dark:opacity-100"
      />
    </button>
  );
}
