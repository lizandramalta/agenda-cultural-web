import { memo } from "react";
import type { EventData } from "../model";
import { EventCard } from "./EventCard";

type UpcomingEventsGridProps = {
  events: EventData[];
};

export const UpcomingEventsGrid = memo(
  ({ events }: UpcomingEventsGridProps) => {
    return (
      <div className="grid grid-cols-1 gap-inset-lg md:grid-cols-2 xl:grid-cols-3">
        {events.map((event) => (
          <EventCard key={event.id} eventData={event} />
        ))}
      </div>
    );
  },
);
