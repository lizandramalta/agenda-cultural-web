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
      <div className="flex flex-col gap-inset-lg py-layout-section-default">
        <div className="flex flex-col gap-stack-sm sm:flex-row sm:items-end sm:justify-between">
          <div className="flex flex-col gap-stack-sm">
            <h2 className="text-foreground-primary text-heading-section font-bold">
              Eventos em destaque
            </h2>
            <p>Uma seleção de experiências culturais para você descobrir</p>
          </div>
          <NavLink
            to="/events"
            className="flex min-h-11 items-center gap-inline-2xs self-start text-foreground-link text-body-secondary font-bold sm:self-auto"
          >
            <span>Ver todos</span>
            <MoveRight size={12} aria-hidden="true" />
          </NavLink>
        </div>

        <div
          className="grid grid-cols-1 gap-inset-lg md:grid-cols-2 lg:grid-cols-3"
          aria-busy={isPending}
          aria-live="polite"
        >
          {isPending &&
            Array.from({ length: 3 }, (_, index) => (
              <EventCardShimmer key={index} />
            ))}

          {!isPending && !hasEvents && (
            <div className="col-span-full">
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
