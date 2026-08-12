import {
  EventGridShimmer,
  EventsGrid,
} from "@/features/events";
import { FeedbackState } from "@/shared/components";
import { CalendarX } from "lucide-react";
import { Filters, Header } from "./sections";
import { PageContainer } from "@/shared/layout";
import { useEventsQuery } from "./hooks";

export function EventsPage() {
  const {
    data: events = [],
    filters,
    isError,
    isPending,
  } = useEventsQuery();

  return (
    <div className="bg-surface-background-primary">
      <Header />
      <Filters
        key={`${filters.category ?? ""}-${filters.startDate ?? ""}-${filters.endDate ?? ""}`}
        filters={filters}
      />
      <PageContainer>
        <div className="order-3 min-w-0 lg:col-start-2 lg:row-start-2 py-layout-section-spacious">
          {isError ? (
            <FeedbackState
              icon={CalendarX}
              title="Não foi possível carregar os eventos"
              description="Tente novamente em alguns instantes."
              role="alert"
            />
          ) : isPending ? (
            <EventGridShimmer />
          ) : events.length > 0 ? (
            <EventsGrid events={events} />
          ) : (
            <FeedbackState
              icon={CalendarX}
              title="Nenhum evento encontrado"
              description="Tente escolher outro período ou categoria."
            />
          )}
        </div>
      </PageContainer>
    </div>
  );
}
