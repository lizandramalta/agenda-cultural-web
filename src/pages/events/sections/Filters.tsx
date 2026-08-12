import { EventCategory, type EventSearchFilters } from "@/features/events";
import { PageContainer } from "@/shared/layout";
import { getDatePreset, getDateRange, type DatePreset } from "@/shared/lib";
import { ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";
import { useSearchParams } from "react-router";

type EventFilters = Omit<EventSearchFilters, "startDate" | "endDate"> & {
  datePreset?: DatePreset;
};

const datePresets: { label: string; value: DatePreset }[] = [
  { label: "Hoje", value: "today" },
  { label: "Amanhã", value: "tomorrow" },
  { label: "Fim de semana", value: "weekend" },
];

type FiltersProps = {
  filters: EventSearchFilters;
};

export function Filters({ filters }: FiltersProps) {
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
    setSearchParams((params) => {
      params.delete("categoria");
      params.delete("aPartirDe");
      params.delete("ate");
      return params;
    });
  };

  const applyFilters = () => {
    const { category, datePreset } = draftFilters;
    const { startDate, endDate } = getDateRange(datePreset);

    setSearchParams((params) => {
      if (category) {
        params.set("categoria", category);
      } else {
        params.delete("categoria");
      }

      if (startDate && endDate) {
        params.set("aPartirDe", startDate);
        params.set("ate", endDate);
      } else {
        params.delete("aPartirDe");
        params.delete("ate");
      }

      return params;
    });
  };

  return (
    <div className="sticky top-[5.8rem] z-40 bg-surface-background-primary pt-inset-md ">
      <PageContainer>
        <div className="bg-surface-elevated p-inset-md rounded-surface border-b-2 border-foreground-default shadow-[0_0.8rem_1.6rem_rgb(15_23_42/12%)]">
          <div
            id="events-filters"
            onClick={toggleFilters}
            className="flex items-center justify-between gap-inline-md pb-inset-sm cursor-pointer"
          >
            <div className="flex items-center md:justify-between gap-inline-md">
              <p
                id="event-filters-title"
                className="text-body-primary text-foreground-primary font-bold"
              >
                Filtrar eventos
              </p>
              <span className="flex h-6 min-w-6 items-center justify-center rounded-full bg-brand-primary-hover px-inline-2xs text-brand-on-primary text-body-secondary">
                {activeFiltersCount}
              </span>
            </div>
            <button
              type="button"
              className="min-h-11 font-bold text-foreground-secondary hover:opacity-70"
            >
              {showFilters ? <ChevronUp /> : <ChevronDown />}
            </button>
          </div>
          <div
            className={`${showFilters ? "flex" : "hidden"} flex-col lg:flex-row gap-inset-lg border-t-2 border-foreground-default py-inset-md`}
          >
            <fieldset>
              <legend className="mb-stack-xs text-body-secondary font-bold text-foreground-primary">
                Quando
              </legend>
              <div className="flex flex-wrap gap-inline-xs">
                {datePresets.map((preset) => {
                  const isSelected = draftFilters.datePreset === preset.value;

                  return (
                    <button
                      key={preset.value}
                      type="button"
                      aria-pressed={isSelected}
                      className={`min-h-11 cursor-pointer rounded-full border px-inset-sm py-inset-xs text-caption-auxiliary font-semibold transition-colors ${
                        isSelected
                          ? "border-brand-primary bg-brand-primary-soft text-brand-primary"
                          : "border-foreground-tertiary bg-surface-card text-foreground-secondary hover:bg-surface-hover"
                      }`}
                      onClick={() => toggleDatePreset(preset.value)}
                    >
                      {preset.label}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <fieldset className="flex-1 flex-col">
              <legend className="mb-stack-xs text-body-secondary font-bold text-foreground-primary">
                Categorias
              </legend>
              <div className="flex flex-wrap gap-inline-xs">
                {Object.values(EventCategory).map((eventCategory) => {
                  const isSelected = draftFilters.category === eventCategory;

                  return (
                    <button
                      key={eventCategory}
                      type="button"
                      aria-pressed={isSelected}
                      className={`min-h-11 cursor-pointer rounded-full border px-inset-sm py-inset-xs text-caption-auxiliary font-semibold transition-colors ${
                        isSelected
                          ? "border-brand-primary bg-brand-primary-soft text-brand-primary"
                          : "border-foreground-tertiary bg-surface-card text-foreground-secondary hover:bg-surface-hover"
                      }`}
                      onClick={() => toggleCategory(eventCategory)}
                    >
                      {eventCategory}
                    </button>
                  );
                })}
              </div>
            </fieldset>
            <div className="flex flex-col gap-inset-sm">
              <button
                type="button"
                className="min-h-11 cursor-pointer rounded-control bg-brand-primary-hover px-inset-md py-inset-sm text-body-secondary font-bold text-brand-on-primary transition-colors hover:bg-brand-primary-pressed"
                onClick={applyFilters}
              >
                Aplicar filtros
              </button>
              <button
                type="button"
                className="min-h-11 cursor-pointer rounded-control px-inset-md py-inset-sm text-body-secondary font-semibold text-foreground-secondary hover:text-foreground-link"
                onClick={clearFilters}
              >
                Limpar
              </button>
            </div>
          </div>
        </div>
      </PageContainer>
    </div>
  );
}

function getDraftFilters(filters: EventSearchFilters): EventFilters {
  return {
    category: filters.category,
    datePreset: getDatePreset(filters.startDate, filters.endDate),
  };
}
