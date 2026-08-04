import type { Theme } from "../../../contexts/ThemeContext";
import { useTheme } from "../../../hooks/useTheme";

export function ThemeSelector() {
  const { theme, setTheme } = useTheme();

  return (
    <label className="flex items-center gap-3 text-foreground-primary">
      <span>Theme</span>

      <select
        value={theme}
        onChange={(event) => setTheme(event.target.value as Theme)}
        className="
          rounded-lg border border-success-border
          bg-surface-card px-3 py-2 text-foreground-primary
        "
      >
        <option value="light">Light</option>
        <option value="dark">Dark</option>
      </select>
    </label>
  );
}
