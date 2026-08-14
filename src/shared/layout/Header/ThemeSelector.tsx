import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/features/theme/useTheme";
const ICON_SIZE = 15;
export function ThemeSelector() {
  const { theme, toggleTheme } = useTheme();
  const Icon = theme === "light" ? Sun : Moon;
  return (
    <button
      type="button"
      aria-label={
        theme === "light" ? "Ativar tema escuro" : "Ativar tema claro"
      }
      onClick={toggleTheme}
    >
      <Icon size={ICON_SIZE} />
    </button>
  );
}
