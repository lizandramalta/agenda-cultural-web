export enum EventSituation {
  OnSale = "Vendas abertas",
  OffSale = "Vendas encerradas",
  Cancelled = "Cancelado",
  Postponed = "Adiado",
  Rescheduled = "Reagendado",
}

export enum EventCategory {
  MUSIC = "Música",
  THEATER = "Teatro",
  CINEMA = "Cinema",
  EXHIBITION = "Exposição",
  DANCE = "Dança",
  FAIR = "Feira",
  WORKSHOP = "Workshop",
  LITERATURE = "Literatura",
  POPULAR_CULTURE = "Cultura Popular",
  OTHER = "Outro",
}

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

export type EventData = {
  id: string;
  name: string;
  category: EventCategory;
  image?: string;
  imageSrcSet?: string;
  startDate?: string;
  startTime?: string;
  endDate?: string;
  endTime?: string;
  timezone?: string;
  situation?: string;
  link?: string;
  address?: EventAddress;
};
