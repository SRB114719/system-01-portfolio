"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

export type ThemeMode = "terminal" | "paper";

const THEME_STORAGE_KEY = "system-01-theme";

type ThemeContextValue = {
  theme: ThemeMode;
  setTheme: (next: ThemeMode) => void;
  toggleTheme: () => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

function isEditableElement(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  return (
    tag === "INPUT" ||
    tag === "TEXTAREA" ||
    tag === "SELECT" ||
    target.isContentEditable
  );
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<ThemeMode>("terminal");

  const applyTheme = useCallback((next: ThemeMode) => {
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // Ignore storage errors in restricted contexts
    }
    setThemeState(next);
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState((current) => {
      const next: ThemeMode = current === "terminal" ? "paper" : "terminal";
      document.documentElement.dataset.theme = next;
      try {
        localStorage.setItem(THEME_STORAGE_KEY, next);
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  }, []);

  useEffect(() => {
    let stored: ThemeMode = "terminal";
    try {
      const raw = localStorage.getItem(THEME_STORAGE_KEY);
      if (raw === "paper" || raw === "terminal") {
        stored = raw;
      }
    } catch {
      stored = "terminal";
    }

    document.documentElement.dataset.theme = stored;
    const syncTimer = window.setTimeout(() => {
      setThemeState(stored);
    }, 0);

    return () => window.clearTimeout(syncTimer);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const key = event.key.toLowerCase();
      if (key !== "i") return;

      const isCtrlOrMeta =
        (event.ctrlKey || event.metaKey) && !event.altKey && !event.shiftKey;
      const isBareKey =
        !event.ctrlKey && !event.metaKey && !event.altKey && !event.shiftKey;

      if (isCtrlOrMeta) {
        event.preventDefault();
        toggleTheme();
        return;
      }

      if (isBareKey && !isEditableElement(event.target)) {
        event.preventDefault();
        toggleTheme();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [toggleTheme]);

  return (
    <ThemeContext.Provider
      value={{ theme, setTheme: applyTheme, toggleTheme }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useTheme must be used inside ThemeProvider");
  }
  return ctx;
}
