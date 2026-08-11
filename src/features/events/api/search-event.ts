import type { EventSearchFilters } from "../model/event-filters.types";
import { DateUtils } from "@/shared/lib/date";
import { mapEventDTOToEventData } from "../model/event.mapper";
import type { TicketmasterDiscoveryAPIResponseDTO } from "../model/discovery-api-response-dto";
import { DISCOVERY_ENDPOINT } from "./events.constants";
import { api } from "./ticketmasterClient";

const UPCOMING_EVENTS_LIMIT = 6;

type SearchEventFilters = Pick<
  EventSearchFilters,
  "query" | "city" | "stateCode"
>;

const isEmpty = (param?: string) => {
  return param?.length == 0;
};

export const searchEvent = async (filters: SearchEventFilters) => {
  const { city, query, stateCode } = filters;

  const params = new URLSearchParams({
    startDateTime: DateUtils.formatDateToServer(new Date()),
    includeTBA: "no",
    includeTBD: "no",
    includeTest: "no",
    sort: "date,asc",
    page: "0",
  });

  if (city && !isEmpty(city) && stateCode && !isEmpty(stateCode)) {
    params.set("city", city);
    params.set("stateCode", stateCode);
  }

  if (query && !isEmpty(query)) {
    params.append("keyword", query);
  } else {
    return;
  }

  const { data } = await api.get<TicketmasterDiscoveryAPIResponseDTO>(
    DISCOVERY_ENDPOINT,
    {
      params,
    },
  );

  return (data._embedded?.events ?? [])
    .filter((event) => event.images.length > 0)
    .slice(0, UPCOMING_EVENTS_LIMIT)
    .map(mapEventDTOToEventData);
};
