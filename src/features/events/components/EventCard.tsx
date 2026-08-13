import { Calendar, MapPin, MoveRight } from "lucide-react";
import type { EventData } from "../model/event.types";
import { NavLink } from "react-router";
import { DateUtils } from "@/shared/lib/date";
import { TimeUtils } from "@/shared/lib/time";

type EventCardProps = {
  eventData: EventData;
};

export function EventCard({ eventData }: EventCardProps) {
  return (
    <article className="grid h-[52rem] grid-rows-2 overflow-hidden rounded-card-featured border-2 border-foreground-default bg-surface-card sm:h-[56rem]">
      <div className="relative min-h-0 overflow-hidden">
        {eventData.image && eventData.image.length != 0 ? (
          <img
            className="h-full w-full object-cover"
            src={eventData.image}
            srcSet={eventData.imageSrcSet}
            sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
            alt={eventData.name}
            loading="lazy"
            decoding="async"
          />
        ) : (
          <div
            className="h-full w-full bg-brand-gradient"
            role="img"
            aria-label={`Imagem indisponível para ${eventData.name}`}
          />
        )}
        <div
          className="pointer-events-none absolute inset-0 z-10 bg-surface-overlay"
          aria-hidden="true"
        />
      </div>

      <div className="flex min-h-0 flex-col">
        <div className="flex flex-1 flex-col gap-stack-md p-inset-lg">
          <span className="text-brand-primary font-bold text-caption-auxiliary">
            {eventData.category.toUpperCase()}
          </span>
          <div className="flex flex-col gap-stack-sm">
            <p className="line-clamp-2 text-foreground-primary font-bold text-heading-component">
              {eventData.name}
            </p>
          </div>

          <div className="flex flex-col gap-stack-xs">
            {eventData.startDate &&
              eventData.startDate.length > 0 &&
              eventData.startTime &&
              eventData.startTime.length > 0 && (
                <div className="flex gap-stack-xs items-center">
                  <Calendar size={14} />
                  <p className="line-clamp-2 text-foreground-secondary text-caption-auxiliary">
                    {DateUtils.formatDateToDisplay(eventData.startDate)} ·{" "}
                    {TimeUtils.formatTimeToDisplay(eventData.startTime)}
                  </p>
                </div>
              )}
            {eventData.address?.address &&
              eventData.address.address.length > 0 &&
              eventData.address.city &&
              eventData.address.city.length > 0 && (
                <div className="flex gap-stack-xs items-center">
                  <MapPin size={14} />
                  <p className="line-clamp-2 text-foreground-secondary text-caption-auxiliary">
                    {eventData.address.address}, {eventData.address.city}
                  </p>
                </div>
              )}
          </div>
        </div>

        <div className="flex items-end justify-end border-t-2 border-foreground-default p-inset-md">
          <NavLink
            to={`/events/${eventData.id}`}
            className="flex min-h-11 items-center gap-inline-2xs text-foreground-link text-body-secondary font-bold"
          >
            <span>Ver detalhes</span>
            <MoveRight size={12} />
          </NavLink>
        </div>
      </div>
    </article>
  );
}
