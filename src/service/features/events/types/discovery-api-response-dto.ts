import type { TicketmasterEventDTO } from "./event-dto.types";

export type TicketmasterDiscoveryAPIResponseDTO = {
  _embedded?: {
    events?: TicketmasterEventDTO[];
  };
  _links?: {
    self?: {
      href: string;
    };
    next?: {
      href: string;
    };
  };
  page?: {
    size: number;
    totalElements: number;
    totalPages: number;
    number: number;
  };
};
