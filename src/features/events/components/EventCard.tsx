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
    <article>
      <div>
        {eventData.image && eventData.image.length != 0 ? (
          <img
            src={eventData.image}
            srcSet={eventData.imageSrcSet}
            sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
            alt={eventData.name}
            loading="lazy"
            decoding="async"
          />
        ) : (
          <div
            role="img"
            aria-label={`Imagem indisponível para ${eventData.name}`}
          />
        )}
        <div aria-hidden="true" />
      </div>

      <div>
        <div>
          <span>{eventData.category.toUpperCase()}</span>
          <div>
            <p>{eventData.name}</p>
          </div>

          <div>
            {eventData.startDate &&
              eventData.startDate.length > 0 &&
              eventData.startTime &&
              eventData.startTime.length > 0 && (
                <div>
                  <Calendar size={14} />
                  <p>
                    {DateUtils.formatDateToDisplay(eventData.startDate)} ·{" "}
                    {TimeUtils.formatTimeToDisplay(eventData.startTime)}
                  </p>
                </div>
              )}
            {eventData.address?.address &&
              eventData.address.address.length > 0 &&
              eventData.address.city &&
              eventData.address.city.length > 0 && (
                <div>
                  <MapPin size={14} />
                  <p>
                    {eventData.address.address}, {eventData.address.city}
                  </p>
                </div>
              )}
          </div>
        </div>

        <div>
          <NavLink to={`/events/${eventData.id}`}>
            <span>Ver detalhes</span>
            <MoveRight size={12} />
          </NavLink>
        </div>
      </div>
    </article>
  );
}
