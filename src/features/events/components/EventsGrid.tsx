import { memo } from "react";
import type { EventData } from "../model";
import { EventCard } from "./EventCard";
type EventsGridProps = {
  events: EventData[];
};
export const EventsGrid = memo(({ events }: EventsGridProps) => {
  return (
    <div>
      {events.map((event) => (
        <EventCard key={event.id} eventData={event} />
      ))}
    </div>
  );
});
