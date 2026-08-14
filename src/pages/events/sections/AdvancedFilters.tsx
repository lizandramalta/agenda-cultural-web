import {
  EventCategory,
  updateEventSearchParams,
  type EventSearchFilters,
} from "@/features/events";
import { PageContainer } from "@/shared/layout";
import { ChevronDown, ChevronUp } from "lucide-react";
import type { FiltersProps } from "./Filters";
import { useSearchParams } from "react-router";
import { useState } from "react";
import { getDatePreset, getDateRange, type DatePreset } from "@/shared/lib";
type EventFilters = Omit<EventSearchFilters, "startDate" | "endDate"> & {
  datePreset?: DatePreset;
};
const datePresets: {
  label: string;
  value: DatePreset;
}[] = [
  { label: "Hoje", value: "today" },
  { label: "Amanhã", value: "tomorrow" },
  { label: "Fim de semana", value: "weekend" },
];
const getDraftFilters = (filters: EventSearchFilters) => {
  return {
    category: filters.category,
    datePreset: getDatePreset(filters.startDate, filters.endDate),
  };
};
export function AdvancedFilters({ filters }: FiltersProps) {
  const [showFilters, setShowFilters] = useState(false);
  const [draftFilters, setDraftFilters] = useState<EventFilters>(() =>
    getDraftFilters(filters),
  );
  const [, setSearchParams] = useSearchParams();
  const activeFiltersCount =
    Number(Boolean(filters.category)) + Number(Boolean(filters.startDate));
  const toggleFilters = () => {
    if (!showFilters) {
      setDraftFilters(getDraftFilters(filters));
    }
    setShowFilters(!showFilters);
  };
  const toggleDatePreset = (datePreset: DatePreset) => {
    setDraftFilters((current) => ({
      ...current,
      datePreset: current.datePreset === datePreset ? undefined : datePreset,
    }));
  };
  const toggleCategory = (category: EventCategory) => {
    setDraftFilters((current) => ({
      ...current,
      category: current.category === category ? undefined : category,
    }));
  };
  const clearFilters = () => {
    setDraftFilters({});
    setSearchParams((params) =>
      updateEventSearchParams(params, {
        category: undefined,
        startDate: undefined,
        endDate: undefined,
      }),
    );
  };
  const applyFilters = () => {
    const { category, datePreset } = draftFilters;
    const { startDate, endDate } = getDateRange(datePreset);
    setSearchParams((params) =>
      updateEventSearchParams(params, { category, startDate, endDate }),
    );
  };
  return (
    <PageContainer>
      <div>
        <div id="events-filters" onClick={toggleFilters}>
          <div>
            <p id="event-filters-title">Filtrar eventos</p>
            <span>{activeFiltersCount}</span>
          </div>
          <button type="button">
            {showFilters ? <ChevronUp /> : <ChevronDown />}
          </button>
        </div>
        <div>
          <fieldset>
            <legend>Quando</legend>
            <div>
              {datePresets.map((preset) => {
                const isSelected = draftFilters.datePreset === preset.value;
                return (
                  <button
                    key={preset.value}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => toggleDatePreset(preset.value)}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>
          </fieldset>

          <fieldset>
            <legend>Categorias</legend>
            <div>
              {Object.values(EventCategory).map((eventCategory) => {
                const isSelected = draftFilters.category === eventCategory;
                return (
                  <button
                    key={eventCategory}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => toggleCategory(eventCategory)}
                  >
                    {eventCategory}
                  </button>
                );
              })}
            </div>
          </fieldset>
          <div>
            <button type="button" onClick={applyFilters}>
              Aplicar filtros
            </button>
            <button type="button" onClick={clearFilters}>
              Limpar
            </button>
          </div>
        </div>
      </div>
    </PageContainer>
  );
}
