import { NavLink } from "react-router";
import { SectionLayout } from "../../../layout";
import { MoveRight } from "lucide-react";
import { useEffect, useState } from "react";
import type { EventData } from "../../../@types";
import { getFeaturedEvents } from "../../../service";
import { EventCard } from "../../../components/ui/EventCard";
import { AxiosError } from "axios";

export function FeaturedEvents() {
  const [events, setEvents] = useState<EventData[]>([]);

  const fetchEvents = async () => {
    try {
      const eventsData = await getFeaturedEvents();
      setEvents(eventsData);
    } catch (error) {
      console.log("Deu ruim: ", error);
      if (error instanceof AxiosError) {
        console.log(error.message);
        console.log(error.response);
      }
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  return (
    <SectionLayout>
      <div className="flex flex-col gap-inset-lg py-layout-section-default">
        <div className="flex justify-between items-end">
          <div className="flex flex-col gap-stack-sm">
            <h3 className="text-foreground-primary text-heading-section font-bold">
              Eventos em destaque
            </h3>
            <p className="text-brand-secondary text-caption-auxiliary">
              Eventos em destaque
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

        <div className="grid grid-cols-3 gap-inset-lg">
          {events.map((event) => (
            <EventCard key={event.id} eventData={event} />
          ))}
        </div>
      </div>
    </SectionLayout>
  );
}
