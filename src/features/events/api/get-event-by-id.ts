import type { EventData } from "../model/event.types";
import { mapEventDTOToEventData } from "../model/event.mapper";
import type { TicketmasterEventDTO } from "../model/event-dto.types";
import { getEventDetailsEndpoint } from "./events.constants";
import { api } from "./ticketmasterClient";

export async function getEventById(eventId: string): Promise<EventData> {
  const { data } = await api.get<TicketmasterEventDTO>(
    getEventDetailsEndpoint(eventId),
  );

  return mapEventDTOToEventData(data);
}
