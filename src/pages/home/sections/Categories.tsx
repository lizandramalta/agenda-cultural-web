import { MoveRight } from "lucide-react";
import { EventCategory } from "../../../@types";
import { SectionLayout } from "../../../layout";
import { NavLink } from "react-router";

const categoryAvatarColors: Record<EventCategory, string> = {
  [EventCategory.MUSIC]: "bg-accent-pink-soft text-accent-pink",
  [EventCategory.THEATER]: "bg-brand-primary-soft text-brand-on-primary-soft",
  [EventCategory.CINEMA]: "bg-accent-blue-soft text-accent-blue",
  [EventCategory.EXHIBITION]: "bg-accent-green-soft text-accent-green",
  [EventCategory.DANCE]: "bg-warning-surface text-warning-foreground",
  [EventCategory.FAIR]: "bg-success-surface text-success-foreground",
  [EventCategory.WORKSHOP]: "bg-info-surface text-info-foreground",
  [EventCategory.LITERATURE]:
    "bg-brand-primary-soft text-brand-on-primary-soft",
  [EventCategory.POPULAR_CULTURE]: "bg-accent-pink-soft text-accent-pink",
  [EventCategory.OTHER]: "bg-surface-interactive text-foreground-secondary",
};

type CategoriesProps = {
  onSelect?: (category: EventCategory) => void;
};

export function Categories({ onSelect }: CategoriesProps) {
  return (
    <SectionLayout>
      <div className="flex flex-col gap-inset-lg py-layout-section-default">
        <div className="flex flex-col gap-stack-sm sm:flex-row sm:items-end sm:justify-between">
          <div className="flex flex-col gap-stack-sm">
            <h3 className="text-foreground-primary text-heading-section font-bold">
              Explore por categoria
            </h3>
            <p className="text-brand-secondary text-caption-auxiliary">
              Encontre eventos do seu jeito
            </p>
          </div>
          <NavLink
            to={"/events"}
            className="flex min-h-11 items-center gap-inline-2xs self-start text-foreground-link text-body-secondary font-bold sm:self-auto"
          >
            <span>Ver todos</span>
            <MoveRight size={12} />
          </NavLink>
        </div>

        <div className="grid grid-cols-1 gap-inset-md sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {Object.values(EventCategory).map((category) => (
            <CategoryCard key={category} label={category} onSelect={onSelect} />
          ))}
        </div>
      </div>
    </SectionLayout>
  );
}

type CategoryCardProps = CategoriesProps & {
  label: EventCategory;
};

function CategoryCard({ label, onSelect }: CategoryCardProps) {
  const initials = label.slice(0, 2).toUpperCase();

  return (
    <div
      className="
      bg-surface-card
      rounded-card
      border-2
      border-foreground-default
      flex 
      items-center 
      justify-between 
      px-inset-md 
      py-inset-lg 
      cursor-pointer     
      min-h-11
      transition-opacity 
      hover:opacity-70
      "
      onClick={() => onSelect?.(label)}
    >
      <div className="flex items-center gap-inline-sm">
        <span
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-control text-caption-auxiliary font-bold ${categoryAvatarColors[label]}`}
          aria-hidden="true"
        >
          {initials}
        </span>
        <p className="text-foreground-primary text-body-secondary font-bold">
          {label}
        </p>
      </div>
      <MoveRight size={12} />
    </div>
  );
}
