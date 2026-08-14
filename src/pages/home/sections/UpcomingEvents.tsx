import { useQuery } from "@tanstack/react-query";
import { CalendarX, MoveRight, SlidersHorizontal, X } from "lucide-react";
import { useState } from "react";
import { NavLink } from "react-router";
import {
  EventCategory,
  getUpcomingEvents,
  type UpcomingEventsFilters,
  EventsGrid,
  EventGridShimmer,
} from "@/features/events";
import { FeedbackState } from "@/shared/components";
import { PageContainer } from "@/shared/layout";
import { getDateRange, type DatePreset } from "@/shared/lib";
type EventFilters = {
  datePreset?: DatePreset;
  category?: EventCategory;
};
const datePresets: {
  label: string;
  value: DatePreset;
}[] = [
  { label: "Hoje", value: "today" },
  { label: "Amanhã", value: "tomorrow" },
  { label: "Fim de semana", value: "weekend" },
];
const STALE_TIME = 10 * 60 * 1000; // 10 minutos
export function UpcomingEvents() {
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [draftFilters, setDraftFilters] = useState<EventFilters>({});
  const [appliedFilters, setAppliedFilters] = useState<EventFilters>({});
  const [queryFilters, setQueryFilters] = useState<UpcomingEventsFilters>({
    category: appliedFilters.category,
    ...getDateRange(appliedFilters.datePreset),
  });
  const {
    data: events,
    isPending,
    isError,
  } = useQuery({
    queryKey: ["upcoming-events", queryFilters],
    queryFn: () => getUpcomingEvents(queryFilters),
    staleTime: STALE_TIME,
  });
  const activeFiltersCount =
    Number(Boolean(appliedFilters.category)) +
    Number(Boolean(appliedFilters.datePreset));
  const applyFilters = () => {
    setAppliedFilters(draftFilters);
    setQueryFilters({
      category: draftFilters.category,
      ...getDateRange(draftFilters.datePreset),
    });
    setFiltersOpen(false);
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
    setAppliedFilters({});
    setQueryFilters({});
  };
  const openFilters = () => {
    setDraftFilters(appliedFilters);
    setFiltersOpen(true);
  };
  const closeFilters = () => {
    setFiltersOpen(false);
  };
  return (
    <PageContainer>
      <div>
        <div
          id="event-filters"
          aria-modal={filtersOpen || undefined}
          role={filtersOpen ? "dialog" : undefined}
          aria-labelledby="event-filters-title"
          onClick={closeFilters}
        >
          <aside onClick={(event) => event.stopPropagation()}>
            <div>
              <div>
                <span>Explorar</span>
                <p id="event-filters-title">Filtrar eventos</p>
              </div>
              <div>
                <button type="button" onClick={clearFilters}>
                  Limpar
                </button>
                <button
                  type="button"
                  aria-label="Fechar filtros"
                  onClick={closeFilters}
                >
                  <X size={20} aria-hidden="true" />
                </button>
              </div>
            </div>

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

            <button type="button" onClick={applyFilters}>
              Aplicar filtros
            </button>
          </aside>
        </div>
        <div>
          <div>
            <div>
              <h2>Próximos eventos</h2>
              <p>Planeje sua agenda cultural</p>
            </div>
            <div>
              <button
                type="button"
                aria-haspopup="dialog"
                aria-expanded={filtersOpen}
                aria-controls="event-filters"
                onClick={openFilters}
              >
                <SlidersHorizontal size={16} aria-hidden="true" />
                <span>Filtros</span>
                <span>{activeFiltersCount}</span>
              </button>
              <NavLink to="/events">
                <span>Ver todos</span>
                <MoveRight size={12} aria-hidden="true" />
              </NavLink>
            </div>
          </div>

          <div>
            {isError ? (
              <FeedbackState
                icon={CalendarX}
                title="Não foi possível carregar os eventos"
                description="Tente novamente em alguns instantes."
                role="alert"
              />
            ) : isPending ? (
              <EventGridShimmer />
            ) : events.length > 0 ? (
              <EventsGrid events={events} />
            ) : (
              <FeedbackState
                icon={CalendarX}
                title="Nenhum evento encontrado"
                description="Tente escolher outro período ou categoria."
              />
            )}
          </div>
        </div>
      </div>
    </PageContainer>
  );
}
