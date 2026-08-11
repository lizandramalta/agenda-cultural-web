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
      className="
      flex 
      min-h-11 min-w-11 
      cursor-pointer 
      items-center justify-center 
      rounded-control
      border-2 
      border-foreground-default
      transition-opacity 
      hover:opacity-70
      "
      onClick={toggleTheme}
    >
      <Icon size={ICON_SIZE} className="text-foreground-secondary" />
    </button>
  );
}
