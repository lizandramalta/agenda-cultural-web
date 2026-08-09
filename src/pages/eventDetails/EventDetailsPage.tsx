import {
  ArrowLeft,
  Calendar,
  CalendarX,
  ExternalLink,
  Info,
  Map,
  TimerIcon,
} from "lucide-react";
import { useEffect, useState } from "react";
import { NavLink, useParams } from "react-router";
import type { EventData } from "../../@types";
import {
  EventBanner,
  EventDetailsShimmer,
  EventInfoCard,
  FeedbackState,
  LocationMap,
} from "../../components";
import { SectionLayout } from "../../layout";
import { getEventById } from "../../service";
import { formatDateToDisplay, formatTimeToDisplay } from "../../utils";

const getTime = (startTime?: string, endTime?: string) => {
  const times = [startTime, endTime]
    .filter((time): time is string => Boolean(time?.length))
    .map(formatTimeToDisplay);

  return times.length > 0 ? times.join(" - ") : "Não informado";
};

const getCityAndState = (city?: string, state?: string) => {
  const location = [city, state].filter(Boolean).join(" - ");
  return location || "Não informado";
};

export function EventDetailsPage() {
  const { eventId } = useParams<{ eventId: string }>();
  const [event, setEvent] = useState<EventData>();
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string>();
  const latitude = event?.address?.latitude;
  const longitude = event?.address?.longitude;
  const hasCoordinates = latitude !== undefined && longitude !== undefined;

  useEffect(() => {
    let isCurrent = true;

    async function loadEvent() {
      if (!eventId) {
        setError("Evento não encontrado.");
        setIsLoading(false);
        return;
      }

      try {
        const eventData = await getEventById(eventId);
        if (isCurrent) setEvent(eventData);
      } catch {
        if (isCurrent) setError("Não foi possível carregar este evento.");
      } finally {
        if (isCurrent) setIsLoading(false);
      }
    }

    loadEvent();

    return () => {
      isCurrent = false;
    };
  }, [eventId]);

  return (
    <div className="grid grid-cols-1 gap-inset-lg pb-layout-section-default">
      <SectionLayout>
        <div className="flex flex-col gap-stack-md pt-layout-section-default">
          <NavLink
            to="/events"
            className="flex min-h-11 w-fit items-center gap-inline-xs text-body-secondary font-bold text-foreground-link hover:opacity-70"
          >
            <ArrowLeft size={18} />
            Voltar para eventos
          </NavLink>
        </div>
      </SectionLayout>

      {isLoading && (
        <SectionLayout>
          <EventDetailsShimmer />
        </SectionLayout>
      )}

      {!isLoading && error && (
        <SectionLayout>
          <FeedbackState
            icon={CalendarX}
            title="Evento não encontrado"
            description={error}
            role="alert"
          />
        </SectionLayout>
      )}

      {!isLoading && !error && event && (
        <>
          <SectionLayout>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-inset-md">
              <EventBanner event={event} />

              <div className="flex h-full flex-col justify-center gap-inset-xl">
                <h1 className="text-foreground-primary font-bold text-heading-section">
                  {event.name}
                </h1>

                <div className="grid grid-cols-1 content-start gap-inset-sm">
                  <EventInfoCard
                    icon={Calendar}
                    label="Data"
                    value={`${event.startDate && event.startDate.length != 0 ? formatDateToDisplay(event.startDate) : "Não informado"}`}
                  />

                  <EventInfoCard
                    icon={TimerIcon}
                    label="Horário"
                    value={getTime(event.startTime, event.endTime)}
                  />

                  <EventInfoCard
                    icon={Info}
                    label="Situação"
                    value={`${event.situation && event.situation.length != 0 ? event.situation : "Não informado"}`}
                  />
                </div>

                {event.link && event.link.length > 0 ? (
                  <a
                    href={event.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-11 w-full items-center justify-center gap-inline-xs rounded-control bg-brand-primary px-inset-md py-inset-sm text-body-secondary font-bold text-brand-on-primary transition-colors hover:bg-brand-primary-hover sm:w-fit"
                  >
                    Ver página oficial do evento
                    <ExternalLink size={16} />
                  </a>
                ) : (
                  <p className="text-caption-auxiliary text-foreground-secondary">
                    Página oficial não informada.
                  </p>
                )}
              </div>
            </div>
          </SectionLayout>
          <SectionLayout>
            <div className="flex flex-col gap-stack-md rounded-card border-2 border-foreground-default bg-surface-card p-layout-section-compact lg:gap-stack-lg">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-stack-md">
                <div className="flex flex-col gap-inline-sm">
                  <span className="text-caption-auxiliary text-brand-primary uppercase font-semibold">
                    Localização
                  </span>
                  <p className="text-heading-section text-foreground-primary">
                    {event.address?.address?.trim() || "Não informado"}
                  </p>
                  <p className="text-body-secondary text-foreground-secondary">
                    {getCityAndState(event.address?.city, event.address?.state)}
                  </p>
                </div>
                <div className="flex w-full h-full md:items-end md:justify-end">
                  {hasCoordinates && (
                    <a
                      className="
                  cursor-pointer
                  flex
                  gap-x-inline-2xs
                  bg-brand-primary-soft 
                  rounded-control 
                  w-fit 
                  h-fit 
                  p-inset-xs
                  text-brand-primary 
                  font-semibold
                  items-center
                  transition-opacity 
                  hover:opacity-70
                  border-2
                "
                      href={`https://www.google.com/maps/search/?api=1&query=${latitude},${longitude}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Abrir no mapa
                      <Map size={16} />
                    </a>
                  )}
                </div>
              </div>
              {hasCoordinates && (
                <LocationMap
                  latitude={latitude}
                  longitude={longitude}
                  name={event.name}
                />
              )}
            </div>
          </SectionLayout>
        </>
      )}
    </div>
  );
}
