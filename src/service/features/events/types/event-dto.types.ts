export type TicketmasterEventDTO = {
  id: string;
  name: string;
  url: string;
  images: TicketmasterImage[];
  dates?: TicketmasterDates;
  classifications?: TicketmasterClassification[];
  _embedded?: TicketmasterEmbedded;
};

export type TicketmasterImage = {
  ratio: string;
  url: string;
  width: number;
  height: number;
  fallback: boolean;
};

type TicketmasterDates = {
  start?: TicketmasterLocalDateTime;
  end?: TicketmasterLocalDateTime;
  timezone?: string;
  status: TicketmasterStatus;
  spanMultipleDays: boolean;
};

type TicketmasterLocalDateTime = {
  localDate: string;
  localTime: string;
};

type TicketmasterStatus = {
  code: TicketmasterSituation;
};

export type TicketmasterClassification = {
  primary?: boolean;
  segment?: TicketmasterSegment;
  genre?: TicketmasterSegment;
  subGenre?: TicketmasterSegment;
  family?: boolean;
};

type TicketmasterSegment = {
  id: string;
  name: string;
};

type TicketmasterEmbedded = {
  venues?: TicketmasterVenue[];
};

type TicketmasterVenue = {
  name?: string;
  postalCode?: string;
  city?: TicketmasterCity;
  state?: TicketmasterState;
  country?: TicketmasterCountry;
  address?: TicketmasterAddress;
  location?: TicketmasterLocation;
};

type TicketmasterCity = {
  name: string;
};

type TicketmasterState = {
  name: string;
  stateCode: string;
};

type TicketmasterCountry = {
  name: string;
  countryCode: string;
};

type TicketmasterAddress = {
  line1: string;
};

type TicketmasterLocation = {
  longitude: string;
  latitude: string;
};

type TicketmasterSituation =
  | "onsale"
  | "offsale"
  | "cancelled"
  | "postponed"
  | "rescheduled";
