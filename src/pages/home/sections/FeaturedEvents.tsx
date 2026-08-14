import { useQuery } from "@tanstack/react-query";
import { CalendarX, MoveRight } from "lucide-react";
import { NavLink } from "react-router";
import {
  EventCard,
  EventCardShimmer,
  getFeaturedEvents,
} from "@/features/events";
import { FeedbackState } from "@/shared/components";
import { PageContainer } from "@/shared/layout";
const STALE_TIME = 10 * 60 * 1000; // 10 minutos
export function FeaturedEvents() {
  const {
    data: events = [],
    isError,
    isPending,
  } = useQuery({
    queryKey: ["featured-events"],
    queryFn: getFeaturedEvents,
    staleTime: STALE_TIME,
  });
  const hasEvents = Boolean(events.length);
  if (isError) {
    return (
      <PageContainer>
        <FeedbackState
          icon={CalendarX}
          title="Não foi possível carregar os eventos"
          description="Tente novamente em alguns instantes."
          role="alert"
        />
      </PageContainer>
    );
  }
  return (
    <PageContainer>
      <div>
        <div>
          <div>
            <h2>Eventos em destaque</h2>
            <p>Uma seleção de experiências culturais para você descobrir</p>
          </div>
          <NavLink to="/events">
            <span>Ver todos</span>
            <MoveRight size={12} aria-hidden="true" />
          </NavLink>
        </div>

        <div aria-busy={isPending} aria-live="polite">
          {isPending &&
            Array.from({ length: 3 }, (_, index) => (
              <EventCardShimmer key={index} />
            ))}

          {!isPending && !hasEvents && (
            <div>
              <FeedbackState
                icon={CalendarX}
                title="Nenhum evento em destaque"
              />
            </div>
          )}

          {!isPending &&
            events.map((event) => (
              <EventCard key={event.id} eventData={event} />
            ))}
        </div>
      </div>
    </PageContainer>
  );
}
