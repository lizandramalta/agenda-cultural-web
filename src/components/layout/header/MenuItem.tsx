import { NavLink, type NavLinkRenderProps } from "react-router";
import type { Path } from "../../../routes";

type MenuItemProps = {
  to: Path;
  label: string;
  end?: boolean;
};

const navLinkClassName = ({ isActive }: NavLinkRenderProps) => {
  const baseClassName = [
    "py-inset-md",
    "hover:text-brand-primary",
    "hover:border-brand-primary",
    "text-body-secondary",
  ].join(" ");

  const stateClassName = isActive
    ? "text-brand-primary font-semibold "
    : "text-foreground-primary";

  return `${baseClassName} ${stateClassName}`;
};

export function MenuItem({ to, label, end }: MenuItemProps) {
  return (
    <NavLink to={to} end={end} className={navLinkClassName}>
      {label}
    </NavLink>
  );
}
