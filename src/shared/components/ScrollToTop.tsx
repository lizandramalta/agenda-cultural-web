import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";
import { useLocation } from "react-router";

const SCROLL_THRESHOLD = 400;

export function ScrollToTop() {
  const { pathname } = useLocation();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [pathname]);

  useEffect(() => {
    const updateVisibility = () => {
      setIsVisible(window.scrollY > SCROLL_THRESHOLD);
    };

    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });

    return () => window.removeEventListener("scroll", updateVisibility);
  }, []);

  if (!isVisible) return null;

  return (
    <button
      type="button"
      aria-label="Voltar ao topo"
      title="Voltar ao topo"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="fixed right-layout-gutter-mobile bottom-[calc(1rem+env(safe-area-inset-bottom))] z-40 flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-full border-2 border-foreground-default bg-surface-elevated text-icon-brand shadow-[0_0.5rem_1.25rem_rgb(15_23_42/18%)] transition-colors hover:bg-surface-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-focus md:right-layout-gutter-tablet lg:right-layout-gutter-desktop xl:right-layout-gutter-wide"
    >
      <ArrowUp aria-hidden="true" size={20} />
    </button>
  );
}
