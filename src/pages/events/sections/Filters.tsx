import { type EventSearchFilters } from "@/features/events";
import { SearchLocationFilters } from "./SearchLocationFilters";
import { AdvancedFilters } from "./AdvancedFilters";
export type FiltersProps = {
  filters: EventSearchFilters;
};
export function Filters({ filters }: FiltersProps) {
  return (
    <div>
      <SearchLocationFilters filters={filters} />
      <AdvancedFilters filters={filters} />
    </div>
  );
}
