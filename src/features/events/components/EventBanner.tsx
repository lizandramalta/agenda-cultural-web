import type { EventData } from "../model/event.types";
import { DateUtils } from "@/shared/lib/date";
type EventBannerProps = {
  event: EventData;
};
export function EventBanner({ event }: EventBannerProps) {
  return (
    <article>
      <div>
        {event.image && event.image.length != 0 ? (
          <div>
            <img
              src={event.image}
              srcSet={event.imageSrcSet}
              sizes="100vw"
              alt={event.name}
              fetchPriority="high"
            />
          </div>
        ) : (
          <div />
        )}
        <div aria-hidden="true" />
      </div>

      <div>
        <div>
          <span>{event.category}</span>
          <div>
            <p>
              {event.address?.city ? event.address?.city + " ·" : ""}{" "}
              {event.startDate
                ? DateUtils.formatDateToDisplay(event.startDate)
                : ""}
            </p>
            <p>{event.name}</p>
          </div>
        </div>
      </div>
    </article>
  );
}
