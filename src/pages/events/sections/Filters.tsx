import { type EventSearchFilters } from "@/features/events";
import { SearchLocationFilters } from "./SearchLocationFilters";
import { AdvancedFilters } from "./AdvancedFilters";

export type FiltersProps = {
  filters: EventSearchFilters;
};

export function Filters({ filters }: FiltersProps) {
  return (
    <div className="flex flex-col gap-stack-md py-inset-md">
      <SearchLocationFilters filters={filters} />
      <AdvancedFilters filters={filters} />
    </div>
  );
}
