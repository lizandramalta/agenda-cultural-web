import { NavLink } from "react-router";
import { SectionLayout } from "../../../layout";
import { MoveRight } from "lucide-react";
import { useEffect, useState } from "react";
import type { EventData } from "../../../@types";
import { getFeaturedEvents } from "../../../service";
import { EventCard } from "../../../components/ui/EventCard";
import { EventCardShimmer } from "../../../components/ui/EventCardShimmer";
import { AxiosError } from "axios";

export function FeaturedEvents() {
  const [events, setEvents] = useState<EventData[]>([]);
  const [isLoading, setIsLoading] = useState(true);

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
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  return (
    <SectionLayout>
      <div className="flex flex-col gap-inset-lg py-layout-section-default">
        <div className="flex flex-col gap-stack-sm sm:flex-row sm:items-end sm:justify-between">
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
            className="flex min-h-11 items-center gap-inline-2xs self-start text-foreground-link text-body-secondary font-bold sm:self-auto"
          >
            <span>Ver todos</span>
            <MoveRight size={12} />
          </NavLink>
        </div>

        <div
          className="grid grid-cols-1 gap-inset-lg md:grid-cols-2 lg:grid-cols-3"
          role={isLoading ? "status" : undefined}
          aria-label={isLoading ? "Buscando eventos em destaque" : undefined}
        >
          {isLoading
            ? Array.from({ length: 3 }, (_, index) => (
                <EventCardShimmer key={index} />
              ))
            : events.map((event) => (
                <EventCard key={event.id} eventData={event} />
              ))}
        </div>
      </div>
    </SectionLayout>
  );
}
