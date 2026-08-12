import type { EventSearchFilters } from "../model/event-filters.types";
import { DateUtils } from "@/shared/lib/date";
import { mapEventDTOToEventData } from "../model/event.mapper";
import type { TicketmasterDiscoveryAPIResponseDTO } from "../model/discovery-api-response-dto";
import { DISCOVERY_ENDPOINT } from "./events.constants";
import { api } from "./ticketmasterClient";
import { categoryTerms } from "../model/event-category.constants";
import type { EventData } from "../model";

const isEmpty = (param?: string) => {
  return param?.length == 0;
};

export const searchEvent = async (filters: EventSearchFilters) => {
  const { city, query, stateCode, category, startDate, endDate, page, size } =
    filters;

  const params = new URLSearchParams({
    startDateTime: DateUtils.formatDateToServer(new Date()),
    includeTBA: "no",
    includeTBD: "no",
    includeTest: "no",
    sort: "date,desc",
    page: String(page),
    size: String(size),
  });

  if (city && !isEmpty(city)) {
    params.set("city", city);
  }

  if (stateCode && !isEmpty(stateCode)) {
    params.set("stateCode", stateCode);
  }

  if (query && !isEmpty(query)) {
    params.append("keyword", query);
  }

  if (startDate && !isEmpty(startDate)) {
    params.set("startDateTime", DateUtils.formatDateToServer(startDate));
  }

  if (endDate && !isEmpty(endDate)) {
    params.append("endDateTime", DateUtils.formatDateToServer(endDate));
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

  const events: EventData[] = (data._embedded?.events ?? [])
    .filter((event) => event.images.length > 0)
    .map(mapEventDTOToEventData);

  return {
    pages: data.page,
    events,
  };
};
