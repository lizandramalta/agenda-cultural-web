import { createEventSearchParams, EventCategory } from "@/features/events";
import { PageContainer } from "@/shared/layout";
import { MoveRight } from "lucide-react";
import { NavLink } from "react-router";

export function Categories() {
  return (
    <PageContainer>
      <div>
        <div>
          <div>
            <h3>Explore por categoria</h3>
            <p>Encontre eventos do seu jeito</p>
          </div>
        </div>

        <div>
          {Object.values(EventCategory).map((category) => (
            <CategoryCard key={category} label={category} />
          ))}
        </div>
      </div>
    </PageContainer>
  );
}
type CategoryCardProps = {
  label: EventCategory;
};
function CategoryCard({ label }: CategoryCardProps) {
  const initials = label.slice(0, 2).toUpperCase();
  return (
    <NavLink to={`/events?${createEventSearchParams({ category: label })}`}>
      <div>
        <span aria-hidden="true">{initials}</span>
        <p>{label}</p>
      </div>
      <MoveRight size={12} />
    </NavLink>
  );
}
