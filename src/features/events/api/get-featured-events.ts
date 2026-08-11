import type { EventData } from "../model/event.types";
import { DateUtils } from "@/shared/lib/date";
import {
  DEFAULT_CANDIDATES_SIZE,
  DISCOVERY_ENDPOINT,
} from "./events.constants";
import { mapEventDTOToEventData } from "../model/event.mapper";
import type { TicketmasterDiscoveryAPIResponseDTO } from "../model/discovery-api-response-dto";
import { api } from "./ticketmasterClient";

const FEATURED_EVENTS_LIMIT = 3;

const createFeaturedEventsParams = () => ({
  startDateTime: DateUtils.formatDateToServer(new Date()),
  includeTBA: "no",
  includeTBD: "no",
  includeTest: "no",
  sort: "date,asc",
  size: DEFAULT_CANDIDATES_SIZE,
  page: 0,
});

export const getFeaturedEvents = async (): Promise<EventData[]> => {
  const { data } = await api.get<TicketmasterDiscoveryAPIResponseDTO>(
    DISCOVERY_ENDPOINT,
    {
      params: createFeaturedEventsParams(),
    },
  );

  return (data._embedded?.events ?? [])
    .filter((event) => event.images.length > 0)
    .slice(0, FEATURED_EVENTS_LIMIT)
    .map(mapEventDTOToEventData);
};
