import {
  searchEvent,
  type EventCategory,
  type EventSearchFilters,
} from "@/features/events";
import { useInfiniteQuery } from "@tanstack/react-query";
import { useSearchParams } from "react-router";

const EVENTS_PAGE_SIZE = 18;
const STALE_TIME = 10 * 60 * 1000;

export function useEventsQuery() {
  const [searchParams] = useSearchParams();

  const filters: EventSearchFilters = {
    query: searchParams.get("keyword") ?? undefined,
    city: searchParams.get("cidade") ?? undefined,
    stateCode: searchParams.get("estado") ?? undefined,
    category: (searchParams.get("categoria") as EventCategory) ?? undefined,
    startDate: searchParams.get("aPartirDe") ?? undefined,
    endDate: searchParams.get("ate") ?? undefined,
    size: EVENTS_PAGE_SIZE,
  };

  const query = useInfiniteQuery({
    queryKey: ["events-list", filters],
    queryFn: ({ pageParam }) => searchEvent({ ...filters, page: pageParam }),
    initialPageParam: 0,
    staleTime: STALE_TIME,
    getNextPageParam: (lastPage) => {
      const nextPage = lastPage.pages.number + 1;
      return nextPage < lastPage.pages.totalPages ? nextPage : undefined;
    },
  });

  return { ...query, filters };
}
