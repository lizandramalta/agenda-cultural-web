import SiteIcon from "@/shared/assets/SiteIcon.png";
import SiteIcon2x from "@/shared/assets/SiteIcon@2x.png";
import SiteIcon3x from "@/shared/assets/SiteIcon@3x.png";
import { NavLink } from "react-router";
export function Brand() {
  return (
    <NavLink to="/" aria-label="Agenda Cultural — página inicial">
      <img
        src={SiteIcon}
        srcSet={`${SiteIcon} 1x, ${SiteIcon2x} 2x, ${SiteIcon3x} 3x`}
        width="32"
        height="32"
        alt=""
      />
      <span>
        Agenda <span>Cultural</span>
      </span>
    </NavLink>
  );
}
