import type { EventData } from "../../../../@types";
import { getEventDetailsEndpoint } from "../constants/endpoints.constants";
import { mapEventDTOToEventData } from "../mappers/event.mapper";
import type { TicketmasterEventDTO } from "../types/event-dto.types";
import { api } from "./api";

export async function getEventById(eventId: string): Promise<EventData> {
  const { data } = await api.get<TicketmasterEventDTO>(
    getEventDetailsEndpoint(eventId),
  );

  return mapEventDTOToEventData(data);
}
