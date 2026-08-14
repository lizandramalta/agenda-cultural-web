import { Outlet } from "react-router";
import { ScrollToTop } from "@/shared/components";
import { Footer } from "./Footer/Footer";
import { Header } from "./Header/Header";

export function AppLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-surface-background-primary">
      <Header />

      <main className="flex-1">
        <Outlet />
      </main>

      <Footer />
      <ScrollToTop />
    </div>
  );
}
