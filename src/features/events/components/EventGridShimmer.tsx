import { memo } from "react";
import { EventCardShimmer } from "./EventCardShimmer";
type EventsGridShimmerProps = {
  quantity?: number;
};
export const EventGridShimmer = memo(
  ({ quantity = 6 }: EventsGridShimmerProps) => {
    return (
      <div role="status" aria-label="Carregando eventos">
        {Array.from({ length: quantity }, (_, index) => (
          <EventCardShimmer key={index} />
        ))}
      </div>
    );
  },
);
