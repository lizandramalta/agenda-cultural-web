import { type EventSearchFilters } from "@/features/events";
import { SearchLocationFilters } from "./SearchLocationFilters";
import { AdvancedFilters } from "./AdvancedFilters";

export type FiltersProps = {
  filters: EventSearchFilters;
};

export function Filters({ filters }: FiltersProps) {
  return (
    <div className="sticky top-[5.8rem] z-40 bg-surface-background-primary py-inset-md flex flex-col gap-stack-md">
      <SearchLocationFilters filters={filters} />
      <AdvancedFilters filters={filters} />
    </div>
  );
}
