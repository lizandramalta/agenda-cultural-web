import type { EventCategory } from "./Event";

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
