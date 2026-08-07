import { Outlet } from "react-router";
import { Header } from "../../components";
import { Footer } from "../../components/layout/Footer";

export function AppLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-surface-background-primary">
      <Header />

      <main className="flex-1">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}
