import type { EventCategory } from "./event.types";

export type EventSearchFilters = {
  query?: string;
  size?: number;
  page?: number;
  category?: EventCategory;
  startDate?: string;
  endDate?: string;
  city?: string;
  stateCode?: string;
};
