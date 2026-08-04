import { Outlet } from "react-router";
import { MenuItem, ThemeSelector } from "../../components";

export function AppLayout() {
  return (
    <div className="bg-surface-background-primary">
      <header className="bg-surface-elevated px-layout-gutter-desktop flex justify-between items-center">
        <h1 className="text-body-primary text-foreground-primary font-bold">
          Agenda <span className="text-brand-primary">Cultural</span>
        </h1>
        <nav className="flex gap-8">
          <MenuItem to="/" label="Início" />
          <MenuItem to="/events" label="Eventos" />
          <MenuItem to="/favorites" label="Favoritos" />
          <MenuItem to="/subscriptions" label="Minhas inscrições" />
        </nav>
        <ThemeSelector />
      </header>

      <main>
        <Outlet />
      </main>

      <footer className="bg-surface-elevated"></footer>
    </div>
  );
}
