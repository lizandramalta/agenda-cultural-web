import type { EventSearchFilters } from "../../../../@types";
import {
  DEFAULT_CANDIDATES_SIZE,
  DISCOVERY_ENDPOINT,
} from "../constants/endpoints.constants";
import { categoryTerms } from "../constants/event-category.constants";
import { mapEventDTOToEventData } from "../mappers/event.mapper";
import type { TicketmasterDiscoveryAPIResponseDTO } from "../types/discovery-api-response-dto";
import { formatDateToServer } from "../../../../utils/DateUtils";
import { api } from "./api";

const UPCOMING_EVENTS_LIMIT = 6;

type UpcomingEventsFilters = Pick<
  EventSearchFilters,
  "category" | "startDate" | "endDate"
>;

const isEmpty = (param?: string) => {
  return param?.length == 0;
};

export const getUpcomingEvents = async (filters: UpcomingEventsFilters) => {
  const { category, endDate, startDate } = filters;

  const params = new URLSearchParams({
    startDateTime: formatDateToServer(new Date()),
    includeTBA: "no",
    includeTBD: "no",
    includeTest: "no",
    sort: "date,asc",
    size: DEFAULT_CANDIDATES_SIZE.toString(),
    page: "0",
  });

  if (startDate && !isEmpty(startDate)) {
    params.set("startDateTime", formatDateToServer(startDate));
  }

  if (endDate && !isEmpty(endDate)) {
    params.append("endDateTime", formatDateToServer(endDate));
  }

  if (category && !isEmpty(category)) {
    categoryTerms[category].forEach((classificationName) => {
      params.append("classificationName", classificationName);
    });
  }

  const { data } = await api.get<TicketmasterDiscoveryAPIResponseDTO>(
    DISCOVERY_ENDPOINT,
    {
      params,
    },
  );

  const events = (data._embedded?.events ?? [])
    .filter((event) => event.images.length > 0)
    .map(mapEventDTOToEventData);

  const filteredEvents = category
    ? events.filter((event) => event.category === category)
    : events;

  return filteredEvents.slice(0, UPCOMING_EVENTS_LIMIT);
};
