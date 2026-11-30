"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
} from "react";

export type Theme = "light" | "dark";

const STORAGE_KEY = "theme";
const DEFAULT_THEME: Theme = "light";

type ThemeContextValue = {
  theme: Theme;
  resolvedTheme: Theme;
  setTheme: (next: Theme) => void;
};

const listeners = new Set<() => void>();

function notify() {
  for (const listener of listeners) {
    listener();
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function readThemeFromClient(): Theme {
  if (typeof window === "undefined") return DEFAULT_THEME;
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "dark" || stored === "light") return stored;
  } catch {
    // Storage unavailable (e.g. private browsing); fall back to DOM attribute.
  }
  return document.documentElement.getAttribute("data-theme") === "dark"
    ? "dark"
    : DEFAULT_THEME;
}

function getServerSnapshot(): Theme {
  return DEFAULT_THEME;
}

function applyThemeToDom(next: Theme, disableTransitions: boolean) {
  const root = document.documentElement;
  let styleEl: HTMLStyleElement | null = null;

  if (disableTransitions) {
    styleEl = document.createElement("style");
    styleEl.textContent =
      "*,*::before,*::after{transition:none!important;animation-duration:0.001ms!important}";
    document.head.appendChild(styleEl);
  }

  root.setAttribute("data-theme", next);
  root.style.colorScheme = next;

  if (styleEl) {
    // Force style flush before removing the temporary transition suppressor.
    void window.getComputedStyle(document.body).opacity;
    const node = styleEl;
    window.setTimeout(() => {
      node.remove();
    }, 1);
  }
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: DEFAULT_THEME,
  resolvedTheme: DEFAULT_THEME,
  setTheme: () => {},
});

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const theme = useSyncExternalStore(
    subscribe,
    readThemeFromClient,
    getServerSnapshot,
  );

  const setTheme = useCallback((next: Theme) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage write errors in restricted contexts.
    }
    applyThemeToDom(next, true);
    notify();
  }, []);

  useEffect(() => {
    applyThemeToDom(theme, false);
  }, [theme]);

  useEffect(() => {
    function onStorage(event: StorageEvent) {
      if (event.key !== STORAGE_KEY) return;
      const next: Theme = event.newValue === "dark" ? "dark" : DEFAULT_THEME;
      applyThemeToDom(next, true);
      notify();
    }

    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const value = useMemo<ThemeContextValue>(
    () => ({ theme, resolvedTheme: theme, setTheme }),
    [theme, setTheme],
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
