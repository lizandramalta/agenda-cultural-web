import { EventGridShimmer, EventsGrid } from "@/features/events";
import { FeedbackState } from "@/shared/components";
import { CalendarX } from "lucide-react";
import { Filters, Header } from "./sections";
import { PageContainer } from "@/shared/layout";
import { useEventsQuery } from "./hooks";
import { useEffect, useRef } from "react";

export function EventsPage() {
  const {
    data,
    filters,
    fetchNextPage,
    hasNextPage,
    isFetchNextPageError,
    isFetchingNextPage,
    isError,
    isPending,
  } = useEventsQuery();
  const loadMoreRef = useRef<HTMLDivElement>(null);

  const events = data?.pages.flatMap((page) => page.events) ?? [];

  useEffect(() => {
    const element = loadMoreRef.current;

    if (!element || !hasNextPage) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isFetchingNextPage) {
          void fetchNextPage();
        }
      },
      { rootMargin: "300px 0px" },
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [fetchNextPage, hasNextPage, isFetchingNextPage]);

  return (
    <div className="bg-surface-background-primary">
      <Header />
      <Filters
        key={`${filters.category ?? ""}-${filters.startDate ?? ""}-${filters.endDate ?? ""}`}
        filters={filters}
      />
      <PageContainer>
        <div className="order-3 min-w-0 lg:col-start-2 lg:row-start-2 py-layout-section-spacious">
          {isError && events.length === 0 ? (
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
          {isFetchingNextPage && (
            <div className="pt-inset-lg" aria-label="Carregando mais eventos">
              <EventGridShimmer />
            </div>
          )}

          {isFetchNextPageError && (
            <div className="flex flex-col items-center gap-inset-sm pt-inset-lg">
              <p className="text-body-secondary text-foreground-secondary">
                Não foi possível carregar mais eventos.
              </p>
              <button
                type="button"
                onClick={() => void fetchNextPage()}
                className="min-h-11 rounded-control bg-brand-primary-hover px-inset-md py-inset-sm text-body-secondary font-bold text-brand-on-primary hover:bg-brand-primary-pressed"
              >
                Tentar novamente
              </button>
            </div>
          )}

          {hasNextPage && !isError && !isFetchNextPageError && (
            <div ref={loadMoreRef} className="h-px" aria-hidden="true" />
          )}

          {events.length > 0 && !hasNextPage && (
            <p className="pt-inset-lg text-center text-body-secondary text-foreground-secondary">
              Você chegou ao fim dos eventos.
            </p>
          )}
        </div>
      </PageContainer>
    </div>
  );
}
