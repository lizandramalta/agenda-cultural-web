import { Moon, Sun } from "lucide-react";
import { useTheme } from "../../../hooks/useTheme";

const ICON_SIZE = 15;

export function ThemeSelector() {
  const { theme, toogleTheme } = useTheme();
  const Icon = theme === "light" ? Sun : Moon;

  return (
    <div
      className="
      flex 
      h-8 w-8 
      cursor-pointer 
      items-center justify-center 
      rounded-control
      border-2 
      border-foreground-default
      transition-opacity 
      hover:opacity-70
      "
      onClick={() => toogleTheme()}
    >
      <Icon size={ICON_SIZE} />
    </div>
  );
}
