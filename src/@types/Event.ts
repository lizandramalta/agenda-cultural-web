type EventSituation =
  | "onsale"
  | "offsale"
  | "cancelled"
  | "postponed"
  | "rescheduled";

type EventCategory =
  | "music"
  | "theater"
  | "cinema"
  | "exhibition"
  | "dance"
  | "festival"
  | "workshop"
  | "literature"
  | "other";

type EventAddress = {
  establishmentName?: string;
  address?: string;
  city?: string;
  state?: string;
  country?: string;
  cep?: string;
  latitude?: number;
  longitude?: number;
};

export type Event = {
  id: string;
  name: string;
  category: EventCategory;
  image: string;
  startDate?: string;
  startTime?: string;
  endDate?: string;
  endTime?: string;
  timezone?: string;
  situation?: EventSituation;
  link?: string;
  address?: EventAddress;
};
