import type { EventData } from "../../../../@types";
import {
  DEFAULT_CANDIDATES_SIZE,
  DISCOVERY_ENDPOINT,
} from "../constants/endpoints.constants";
import { mapEventDTOToEventData } from "../mappers/event.mapper";
import type { TicketmasterDiscoveryAPIResponseDTO } from "../types/discovery-api-response-dto";
import { formatDateToServer } from "../../../../utils/DateUtils";
import { api } from "./api";

const FEATURED_EVENTS_LIMIT = 3;

const createFeaturedEventsParams = () => ({
  startDateTime: formatDateToServer(new Date()),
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
