import SiteIcon from "@/shared/assets/SiteIcon.png";
import { NavLink } from "react-router";

export function Brand() {
  return (
    <NavLink
      to="/"
      className="flex items-center gap-2"
      aria-label="Agenda Cultural — página inicial"
    >
      <img className="h-8 w-8" src={SiteIcon} width="32" height="32" alt="" />
      <span className="text-caption-auxiliary font-bold text-foreground-primary sm:text-body-primary">
        Agenda <span className="text-brand-primary">Cultural</span>
      </span>
    </NavLink>
  );
}
