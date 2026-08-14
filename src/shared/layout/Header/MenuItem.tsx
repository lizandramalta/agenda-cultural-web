import { NavLink } from "react-router";
import type { To } from "react-router";

type MenuItemProps = {
  to: To;
  label: string;
  end?: boolean;
};

export function MenuItem({ to, label, end }: MenuItemProps) {
  return (
    <NavLink to={to} end={end}>
      {label}
    </NavLink>
  );
}
