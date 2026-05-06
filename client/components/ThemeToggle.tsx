import { Moon, Sun } from "lucide-react";
import { useSettings } from "@/contexts/SettingsContext";

export default function ThemeToggle() {
  const { theme, setTheme } = useSettings();
  const isDark = document.documentElement.classList.contains("dark");

  return (
    <button
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="rounded-lg p-2 text-foreground transition-colors hover:bg-muted"
      title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
    >
      {isDark ? (
        <Sun className="h-5 w-5" />
      ) : (
        <Moon className="h-5 w-5" />
      )}
    </button>
  );
}
