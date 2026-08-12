import {
  searchEvent,
  type EventCategory,
  type EventSearchFilters,
} from "@/features/events";
import { useQuery } from "@tanstack/react-query";
import { useSearchParams } from "react-router";

const EVENTS_PAGE_SIZE = 18;
const STALE_TIME = 10 * 60 * 1000;

export function useEventsQuery(page = 0) {
  const [searchParams] = useSearchParams();

  const filters: EventSearchFilters = {
    query: searchParams.get("keyword") ?? undefined,
    city: searchParams.get("cidade") ?? undefined,
    stateCode: searchParams.get("estado") ?? undefined,
    category: (searchParams.get("categoria") as EventCategory) ?? undefined,
    startDate: searchParams.get("aPartirDe") ?? undefined,
    endDate: searchParams.get("ate") ?? undefined,
    size: EVENTS_PAGE_SIZE,
    page,
  };

  const query = useQuery({
    queryKey: ["events-list", filters],
    queryFn: () => searchEvent(filters),
    staleTime: STALE_TIME,
  });

  return { ...query, filters };
}
