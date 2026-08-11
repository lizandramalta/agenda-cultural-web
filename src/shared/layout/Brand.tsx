import SiteIcon from "@/shared/assets/SiteIcon.png";
import SiteIcon2x from "@/shared/assets/SiteIcon@2x.png";
import SiteIcon3x from "@/shared/assets/SiteIcon@3x.png";
import { NavLink } from "react-router";

export function Brand() {
  return (
    <NavLink
      to="/"
      className="flex items-center gap-2"
      aria-label="Agenda Cultural — página inicial"
    >
      <img
        className="h-8 w-8"
        src={SiteIcon}
        srcSet={`${SiteIcon} 1x, ${SiteIcon2x} 2x, ${SiteIcon3x} 3x`}
        width="32"
        height="32"
        alt=""
      />
      <span className="text-caption-auxiliary font-bold text-foreground-primary sm:text-body-primary">
        Agenda <span className="text-brand-primary">Cultural</span>
      </span>
    </NavLink>
  );
}
