import type { EventData } from "../../../../@types";
import type {
  TicketmasterEventDTO,
  TicketmasterImage,
} from "../types/event-dto.types";
import { mapEventCategory } from "./event-category-mapper";
import { mapEventSituation } from "./event-situation.mapper";

const parseCoordinate = (coordinate?: string): number | undefined => {
  if (!coordinate) return undefined;

  const parsedCoordinate = Number(coordinate);
  return Number.isFinite(parsedCoordinate) ? parsedCoordinate : undefined;
};

function getMainImage(images?: TicketmasterImage[]) {
  const eventImages = images?.filter((image) => !image.fallback) ?? [];

  const landscapeImages = eventImages
    .filter((image) => image.ratio === "16_9")
    .sort((firstImage, secondImage) => {
      return secondImage.width - firstImage.width;
    });

  const mainImage = landscapeImages[0] ?? eventImages[0] ?? images?.[0];

  return mainImage?.url;
}

export const mapEventDTOToEventData = (
  event: TicketmasterEventDTO,
): EventData => {
  const venue = event._embedded?.venues?.[0];

  return {
    id: event.id,
    name: event.name,
    category: mapEventCategory(event.classifications),
    image: getMainImage(event.images),
    startDate: event.dates?.start?.localDate,
    startTime: event.dates?.start?.localTime,
    endDate: event.dates?.end?.localDate,
    endTime: event.dates?.end?.localTime,
    timezone: event.dates?.timezone,
    situation: mapEventSituation(event.dates?.status?.code),
    link: event.url,
    address: {
      establishmentName: venue?.name,
      address: venue?.address?.line1,
      city: venue?.city?.name,
      state: venue?.state?.name,
      country: venue?.country?.name,
      cep: venue?.postalCode,
      latitude: parseCoordinate(venue?.location?.latitude),
      longitude: parseCoordinate(venue?.location?.longitude),
    },
  };
};
