import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type ThemeSetting = "light" | "dark" | "system";
export type DateRangeSetting = "today" | "thisWeek" | "thisMonth" | "thisYear";

export interface SettingsState {
  currency: string;
  theme: ThemeSetting;
  dateRange: DateRangeSetting;
}

interface SettingsContextValue extends SettingsState {
  setCurrency: (currency: string) => void;
  setTheme: (theme: ThemeSetting) => void;
  setDateRange: (dateRange: DateRangeSetting) => void;
}

const STORAGE_KEY = "expenseSpy.settings.v1";

const defaultSettings: SettingsState = {
  currency: "INR",
  theme: "dark",
  dateRange: "thisMonth",
};

const SettingsContext = createContext<SettingsContextValue | undefined>(
  undefined,
);

function readStoredSettings(): SettingsState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultSettings;
    const parsed = JSON.parse(raw) as Partial<SettingsState>;
    return {
      currency:
        typeof parsed.currency === "string" ? parsed.currency : "INR",
      theme:
        parsed.theme === "light" || parsed.theme === "dark" || parsed.theme === "system"
          ? parsed.theme
          : "dark",
      dateRange:
        parsed.dateRange === "today" ||
        parsed.dateRange === "thisWeek" ||
        parsed.dateRange === "thisMonth" ||
        parsed.dateRange === "thisYear"
          ? parsed.dateRange
          : "thisMonth",
    };
  } catch {
    return defaultSettings;
  }
}

function persistSettings(next: SettingsState) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // ignore write errors (private mode, quota, etc.)
  }
}

function applyThemeSetting(theme: ThemeSetting) {
  const prefersDark =
    typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-color-scheme: dark)")?.matches;

  const shouldBeDark = theme === "dark" || (theme === "system" && prefersDark);
  document.documentElement.classList.toggle("dark", shouldBeDark);
}

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<SettingsState>(() => {
    // localStorage is available in browser; this initializer runs client-side.
    return defaultSettings;
  });

  // Hydrate once on mount (avoid SSR assumptions; also keeps StrictMode happy)
  useEffect(() => {
    setSettings(readStoredSettings());
  }, []);

  // Persist + apply theme whenever settings change
  useEffect(() => {
    persistSettings(settings);
    applyThemeSetting(settings.theme);
  }, [settings]);

  // Keep "system" theme in sync on OS theme changes
  useEffect(() => {
    if (settings.theme !== "system") return;
    const mql = window.matchMedia?.("(prefers-color-scheme: dark)");
    if (!mql) return;

    const handler = () => applyThemeSetting("system");
    mql.addEventListener?.("change", handler);
    return () => mql.removeEventListener?.("change", handler);
  }, [settings.theme]);

  const value = useMemo<SettingsContextValue>(
    () => ({
      ...settings,
      setCurrency: (currency) =>
        setSettings((prev) => ({ ...prev, currency })),
      setTheme: (theme) => setSettings((prev) => ({ ...prev, theme })),
      setDateRange: (dateRange) =>
        setSettings((prev) => ({ ...prev, dateRange })),
    }),
    [settings],
  );

  return (
    <SettingsContext.Provider value={value}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  const ctx = useContext(SettingsContext);
  if (!ctx) {
    throw new Error("useSettings must be used inside SettingsProvider");
  }
  return ctx;
}

