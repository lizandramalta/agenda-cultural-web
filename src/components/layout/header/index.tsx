import { Title } from "../Title";
import { MenuItem } from "./MenuItem";
import { ThemeSelector } from "./ThemeSelector";

export function Header() {
  return (
    <header
      className="
      sticky
      top-0 
      z-50 
      flex 
      items-center 
      justify-between 
      bg-surface-elevated 
      px-layout-gutter-desktop 
      border-b-2 
      border-foreground-default"
    >
      <Title />
      <nav className="flex gap-8">
        <MenuItem to="/" label="Início" />
        <MenuItem to="/events" label="Eventos" />
        <MenuItem to="/favorites" label="Favoritos" />
        <MenuItem to="/subscriptions" label="Minhas inscrições" />
      </nav>
      <ThemeSelector />
    </header>
  );
}
