import { memo } from "react";
import { EventCardShimmer } from "./EventCardShimmer";

type EventsGridShimmerProps = {
  quantity?: number;
};

export const EventGridShimmer = memo(
  ({ quantity = 6 }: EventsGridShimmerProps) => {
    return (
      <div
        className="grid grid-cols-1 gap-inset-lg md:grid-cols-2 xl:grid-cols-3"
        role="status"
        aria-label="Carregando eventos"
      >
        {Array.from({ length: quantity }, (_, index) => (
          <EventCardShimmer key={index} />
        ))}
      </div>
    );
  },
);
