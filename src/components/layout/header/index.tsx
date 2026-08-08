import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Title } from "../Title";
import { MenuItem } from "./MenuItem";
import { ThemeSelector } from "./ThemeSelector";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 lg:z-100 xl:z-100 border-b-2 border-foreground-default bg-surface-elevated">
      <div className="relative mx-auto flex min-h-14 w-full max-w-[144rem] items-center justify-between gap-inline-sm px-layout-gutter-mobile md:px-layout-gutter-tablet lg:px-layout-gutter-desktop xl:px-layout-gutter-wide">
        <Title />

        <nav
          className={`${menuOpen ? "flex" : "hidden"} absolute left-0 top-full w-full flex-col border-b-2 border-foreground-default bg-surface-elevated px-layout-gutter-mobile shadow-lg md:px-layout-gutter-tablet lg:static lg:flex lg:w-auto lg:flex-row lg:gap-8 lg:border-0 lg:bg-transparent lg:px-0 lg:shadow-none`}
          aria-label="Navegação principal"
          onClick={() => setMenuOpen(false)}
        >
          <MenuItem to="/" label="Início" end />
          <MenuItem to="/events" label="Eventos" />
          <MenuItem to="/favorites" label="Favoritos" />
          <MenuItem to="/subscriptions" label="Minhas inscrições" />
        </nav>

        <div className="flex items-center gap-inline-xs">
          <ThemeSelector />
          <button
            type="button"
            className="flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-control text-icon-primary hover:bg-surface-hover lg:hidden"
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
    </header>
  );
}
