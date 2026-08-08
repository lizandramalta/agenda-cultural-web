import { NavLink } from "react-router";
import { SectionLayout } from "../../../layout";
import { CalendarX, MoveRight, SlidersHorizontal, X } from "lucide-react";
import { useEffect, useState } from "react";
import { EventCategory, type EventData } from "../../../@types";
import { getUpcomingEvents } from "../../../service";
import { EventCard } from "../../../components/ui/EventCard";
import { EventCardShimmer } from "../../../components/ui/EventCardShimmer";
import { AxiosError } from "axios";

type DatePreset = "today" | "tomorrow" | "weekend";

const datePresets: { label: string; value: DatePreset }[] = [
  { label: "Hoje", value: "today" },
  { label: "Amanhã", value: "tomorrow" },
  { label: "Fim de semana", value: "weekend" },
];

function endOfDay(date: Date) {
  const result = new Date(date);
  result.setHours(23, 59, 59, 0);
  return result;
}

function getDateRange(preset?: DatePreset) {
  if (!preset) return {};

  const now = new Date();

  if (preset === "today") {
    return {
      startDate: now.toISOString(),
      endDate: endOfDay(now).toISOString(),
    };
  }

  if (preset === "tomorrow") {
    const tomorrow = new Date(now);
    tomorrow.setDate(tomorrow.getDate() + 1);
    tomorrow.setHours(0, 0, 0, 0);

    return {
      startDate: tomorrow.toISOString(),
      endDate: endOfDay(tomorrow).toISOString(),
    };
  }

  const day = now.getDay();
  const daysUntilSaturday = day === 0 ? 0 : (6 - day + 7) % 7;
  const saturday = new Date(now);
  saturday.setDate(saturday.getDate() + daysUntilSaturday);

  if (day !== 0 && day !== 6) {
    saturday.setHours(0, 0, 0, 0);
  }

  const sunday = new Date(saturday);
  if (day !== 0) sunday.setDate(sunday.getDate() + 1);

  return {
    startDate: day === 0 ? now.toISOString() : saturday.toISOString(),
    endDate: endOfDay(sunday).toISOString(),
  };
}

export function UpcomingEvents() {
  const [events, setEvents] = useState<EventData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [datePreset, setDatePreset] = useState<DatePreset>();
  const [category, setCategory] = useState<EventCategory>();
  const [appliedDatePreset, setAppliedDatePreset] = useState<DatePreset>();
  const [appliedCategory, setAppliedCategory] = useState<EventCategory>();
  const [filtersOpen, setFiltersOpen] = useState(false);
  const activeFiltersCount =
    Number(Boolean(appliedDatePreset)) + Number(Boolean(appliedCategory));

  const fetchEvents = async (
    filters: Parameters<typeof getUpcomingEvents>[0] = {},
  ) => {
    setIsLoading(true);

    try {
      const eventsData = await getUpcomingEvents(filters);
      setEvents(eventsData);
    } catch (error) {
      setEvents([]);
      console.log("Deu ruim: ", error);
      if (error instanceof AxiosError) {
        console.log(error.message);
        console.log(error.response);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const applyFilters = () => {
    setAppliedDatePreset(datePreset);
    setAppliedCategory(category);
    fetchEvents({
      ...getDateRange(datePreset),
      category,
    });
    setFiltersOpen(false);
  };

  const clearFilters = () => {
    setDatePreset(undefined);
    setCategory(undefined);
    setAppliedDatePreset(undefined);
    setAppliedCategory(undefined);
    fetchEvents();
  };

  const openFilters = () => {
    setDatePreset(appliedDatePreset);
    setCategory(appliedCategory);
    setFiltersOpen(true);
  };

  const closeFilters = () => {
    setDatePreset(appliedDatePreset);
    setCategory(appliedCategory);
    setFiltersOpen(false);
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  return (
    <SectionLayout>
      <div className="grid grid-cols-1 gap-layout-section-compact py-layout-section-default lg:grid-cols-[28.8rem_minmax(0,1fr)]">
        <div
          id="event-filters"
          className={`${filtersOpen ? "flex" : "hidden"} fixed inset-0 z-[60] items-center justify-center bg-surface-overlay p-layout-gutter-mobile lg:static lg:order-1 lg:col-start-1 lg:row-start-2 lg:flex lg:self-start lg:bg-transparent lg:p-0`}
          aria-modal={filtersOpen || undefined}
          role={filtersOpen ? "dialog" : undefined}
          aria-labelledby="event-filters-title"
          onClick={closeFilters}
        >
          <aside
            className="relative flex max-h-[calc(100dvh-3.2rem)] w-full max-w-[48rem] flex-col gap-stack-lg overflow-y-auto rounded-card border-2 border-foreground-default bg-surface-elevated p-inset-md lg:max-h-none lg:max-w-none lg:overflow-visible"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-inline-sm border-b-2 border-foreground-default pb-inset-md pt-inset-md">
              <div className="flex flex-col gap-inset-xs">
                <span className="text-foreground-secondary text-caption-auxiliary uppercase font-bold">
                  Explorar
                </span>
                <p
                  id="event-filters-title"
                  className="text-body-primary text-foreground-primary font-bold"
                >
                  Filtrar eventos
                </p>
              </div>
              <div className="flex items-center gap-inline-xs">
                <button
                  type="button"
                  className="min-h-11 cursor-pointer px-inset-xs text-caption-auxiliary font-bold text-foreground-link hover:opacity-70"
                  onClick={clearFilters}
                >
                  Limpar
                </button>
                <button
                  type="button"
                  className="flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-control text-icon-primary hover:bg-surface-hover lg:hidden"
                  aria-label="Fechar filtros"
                  onClick={closeFilters}
                >
                  <X size={20} />
                </button>
              </div>
            </div>

            <fieldset className="flex flex-col border-b-2 border-foreground-default pb-inset-md pt-inset-md">
              <legend className="mb-stack-xs text-body-secondary font-bold text-foreground-primary">
                Quando
              </legend>
              <div className="flex flex-wrap gap-inline-xs">
                {datePresets.map((preset) => {
                  const isSelected = datePreset === preset.value;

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
                      onClick={() => setDatePreset(preset.value)}
                    >
                      {preset.label}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <fieldset className="flex flex-col border-b-2 border-foreground-default pb-inset-md pt-inset-md">
              <legend className="mb-stack-xs text-body-secondary font-bold text-foreground-primary">
                Categorias
              </legend>
              <div className="flex flex-wrap gap-inline-xs">
                {Object.values(EventCategory).map((eventCategory) => {
                  const isSelected = category === eventCategory;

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
                      onClick={() => setCategory(eventCategory)}
                    >
                      {eventCategory}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <button
              type="button"
              className="min-h-11 cursor-pointer rounded-control bg-brand-primary px-inset-md py-inset-sm text-body-secondary font-bold text-brand-on-primary transition-colors hover:bg-brand-primary-hover"
              onClick={applyFilters}
            >
              Aplicar filtros
            </button>
          </aside>
        </div>
        <div className="contents">
          <div className="order-1 flex min-w-0 flex-col gap-stack-sm lg:col-span-2 lg:col-start-1 lg:order-2 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex min-w-0 flex-1 flex-col gap-stack-sm">
              <h3 className="text-foreground-primary text-heading-section font-bold">
                Próximos eventos
              </h3>
              <p className="text-brand-secondary text-caption-auxiliary">
                Planeje sua agenda cultural
              </p>
            </div>
            <div className="flex items-center gap-inline-xs self-start sm:self-auto">
              <button
                type="button"
                className="flex min-h-11 shrink-0 cursor-pointer items-center gap-inline-xs rounded-control border-2 border-foreground-default bg-surface-elevated px-inset-sm text-caption-auxiliary font-bold text-foreground-primary lg:hidden"
                aria-haspopup="dialog"
                aria-expanded={filtersOpen}
                aria-controls="event-filters"
                onClick={openFilters}
              >
                <SlidersHorizontal size={16} />
                <span>Filtros</span>
                <span className="flex h-8 min-w-8 items-center justify-center rounded-full bg-brand-primary px-inline-2xs text-brand-on-primary">
                  {activeFiltersCount}
                </span>
              </button>
              <NavLink
                to={"/events"}
                className="flex min-h-11 items-center gap-inline-2xs text-foreground-link text-body-secondary font-bold"
              >
                <span>Ver todos</span>
                <MoveRight size={12} />
              </NavLink>
            </div>
          </div>

          <div className="order-3 min-w-0 lg:col-start-2 lg:row-start-2">
            {isLoading ? (
              <div
                className="grid grid-cols-1 gap-inset-lg md:grid-cols-2 xl:grid-cols-3"
                role="status"
                aria-label="Buscando eventos"
              >
                {Array.from({ length: 6 }, (_, index) => (
                  <EventCardShimmer key={index} />
                ))}
              </div>
            ) : events.length > 0 ? (
              <div className="grid grid-cols-1 gap-inset-lg md:grid-cols-2 xl:grid-cols-3">
                {events.map((event) => (
                  <EventCard key={event.id} eventData={event} />
                ))}
              </div>
            ) : (
              <div className="flex min-h-64 flex-col items-center justify-center gap-stack-sm rounded-card border-2 border-foreground-default bg-surface-card p-inset-lg text-center">
                <CalendarX size={32} className="text-icon-secondary" />
                <p className="text-body-primary font-bold text-foreground-primary">
                  Nenhum evento encontrado
                </p>
                <p className="text-caption-auxiliary text-foreground-secondary">
                  Tente escolher outro período ou categoria.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </SectionLayout>
  );
}
