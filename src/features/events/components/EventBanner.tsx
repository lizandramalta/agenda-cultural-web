import type { EventData } from "../model/event.types";
import { DateUtils } from "@/shared/lib/date";

type EventBannerProps = {
  event: EventData;
};

export function EventBanner({ event }: EventBannerProps) {
  return (
    <article className="relative min-h-[40rem] w-full overflow-hidden rounded-card-featured">
      <div className="absolute inset-0 z-10">
        {event.image && event.image.length != 0 ? (
          <div className="h-full w-full">
            <img
              className="h-full w-full object-cover"
              src={event.image}
              srcSet={event.imageSrcSet}
              sizes="100vw"
              alt={event.name}
              fetchPriority="high"
            />
          </div>
        ) : (
          <div className="h-full w-full bg-brand-gradient" />
        )}
        <div
          className="pointer-events-none absolute inset-0 z-10 bg-surface-overlay"
          aria-hidden="true"
        />
      </div>

      <div className="absolute inset-0 z-20">
        <div className="flex h-full flex-col justify-between px-inset-md pb-inset-xl pt-inset-md">
          <span className="text-accent-pink uppercase text-caption-auxiliary font-bold p-inset-xs bg-accent-pink-soft rounded-control w-fit">
            {event.category}
          </span>
          <div>
            <p className="text-brand-on-primary uppercase text-body-secondary font-bold">
              {event.address?.city ? event.address?.city + " ·" : ""}{" "}
              {event.startDate
                ? DateUtils.formatDateToDisplay(event.startDate)
                : ""}
            </p>
            <p className="text-brand-on-primary uppercase text-heading-page font-bold">
              {event.name}
            </p>
          </div>
        </div>
      </div>
    </article>
  );
}
