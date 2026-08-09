export const DISCOVERY_ENDPOINT = "/discovery/v2/events.json";
export const DEFAULT_CANDIDATES_SIZE = 20;

export const getEventDetailsEndpoint = (eventId: string) =>
  `/discovery/v2/events/${encodeURIComponent(eventId)}.json`;
