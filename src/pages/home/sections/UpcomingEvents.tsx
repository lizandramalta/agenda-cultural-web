import { NavLink } from "react-router";
import { SectionLayout } from "../../../layout";
import { CalendarX, MoveRight } from "lucide-react";
import { useEffect, useState } from "react";
import { EventCategory, type EventData } from "../../../@types";
import { getUpcomingEvents } from "../../../service";
import { EventCard } from "../../../components/ui/EventCard";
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
    fetchEvents({
      ...getDateRange(datePreset),
      category,
    });
  };

  const clearFilters = () => {
    setDatePreset(undefined);
    setCategory(undefined);
    fetchEvents();
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  return (
    <SectionLayout>
      <div className="flex gap-layout-section-compact py-layout-section-default">
        <aside className="flex w-72 shrink-0 flex-col gap-stack-lg rounded-card border-2 border-foreground-default bg-surface-elevated p-inset-md">
          <div className="flex items-baseline justify-between gap-inline-sm border-b-2 border-foreground-default pt-inset-md pb-inset-md">
            <div className="flex flex-col gap-inset-xs">
              <span className="text-foreground-secondary text-caption-auxiliary uppercase font-bold">
                Explorar
              </span>
              <p className="text-body-primary text-foreground-primary font-bold">
                Filtrar eventos
              </p>
            </div>
            <button
              type="button"
              className="cursor-pointer text-caption-auxiliary font-bold text-foreground-link hover:opacity-70"
              onClick={clearFilters}
            >
              Limpar
            </button>
          </div>

          <fieldset className="flex flex-col border-b-2 border-foreground-default pt-inset-md pb-inset-md">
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
                    className={`cursor-pointer rounded-full border px-inset-sm py-inset-xs text-caption-auxiliary font-semibold transition-colors ${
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

          <fieldset className="flex flex-col border-b-2 border-foreground-default pt-inset-md pb-inset-md">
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
                    className={`cursor-pointer rounded-full border px-inset-sm py-inset-xs text-caption-auxiliary  font-semibold  transition-colors ${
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
            className="cursor-pointer rounded-control bg-brand-primary px-inset-md py-inset-sm text-body-secondary font-bold text-brand-on-primary transition-colors hover:bg-brand-primary-hover"
            onClick={applyFilters}
          >
            Aplicar filtros
          </button>
        </aside>
        <div className="flex min-w-0 flex-1 flex-col gap-inset-lg">
          <div className="flex justify-between items-end">
            <div className="flex flex-col gap-stack-sm">
              <h3 className="text-foreground-primary text-heading-section font-bold">
                Próximos eventos
              </h3>
              <p className="text-brand-secondary text-caption-auxiliary">
                Planeje sua agenda cultural
              </p>
            </div>
            <NavLink
              to={"/events"}
              className="flex items-center gap-inline-2xs text-foreground-link text-body-secondary font-bold"
            >
              <span>Ver todos</span>
              <MoveRight size={12} />
            </NavLink>
          </div>

          {isLoading ? (
            <div className="flex min-h-64 items-center justify-center rounded-card border-2 border-foreground-default bg-surface-card p-inset-lg">
              <p className="text-body-secondary text-foreground-secondary">
                Buscando eventos...
              </p>
            </div>
          ) : events.length > 0 ? (
            <div className="grid grid-cols-3 gap-inset-lg">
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
    </SectionLayout>
  );
}
