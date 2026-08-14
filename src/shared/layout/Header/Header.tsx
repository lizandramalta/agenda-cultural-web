import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Brand } from "../Brand";
import { MenuItem } from "./MenuItem";
import { ThemeSelector } from "./ThemeSelector";
export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <header>
      <div>
        <Brand />

        <nav
          aria-label="Navegação principal"
          onClick={() => setMenuOpen(false)}
        >
          <MenuItem to="/" label="Início" end />
          <MenuItem to="/events" label="Eventos" />
        </nav>

        <div>
          <ThemeSelector />
          <button
            type="button"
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
