import type { EventData } from "./event.types";
import type {
  TicketmasterEventDTO,
  TicketmasterImage,
} from "./event-dto.types";
import { mapEventCategory } from "./event-category-mapper";
import { mapEventSituation } from "./event-situation.mapper";

const parseCoordinate = (coordinate?: string): number | undefined => {
  if (!coordinate) return undefined;

  const parsedCoordinate = Number(coordinate);
  return Number.isFinite(parsedCoordinate) ? parsedCoordinate : undefined;
};

function getEventImage(images?: TicketmasterImage[]) {
  const eventImages = images?.filter((image) => !image.fallback) ?? [];

  const landscapeImages = eventImages
    .filter((image) => image.ratio === "16_9")
    .sort((firstImage, secondImage) => {
      return secondImage.width - firstImage.width;
    });

  const mainImage = landscapeImages[0] ?? eventImages[0] ?? images?.[0];
  const responsiveImages = landscapeImages.length
    ? landscapeImages
    : mainImage
      ? [mainImage]
      : [];
  const uniqueImagesByWidth = new Map<number, TicketmasterImage>();

  responsiveImages.forEach((image) => {
    uniqueImagesByWidth.set(image.width, image);
  });

  return {
    src: mainImage?.url,
    srcSet: Array.from(uniqueImagesByWidth.values())
      .sort((firstImage, secondImage) => firstImage.width - secondImage.width)
      .map((image) => `${image.url} ${image.width}w`)
      .join(", "),
  };
}

export const mapEventDTOToEventData = (
  event: TicketmasterEventDTO,
): EventData => {
  const venue = event._embedded?.venues?.[0];
  const eventImage = getEventImage(event.images);

  return {
    id: event.id,
    name: event.name,
    category: mapEventCategory(event.classifications),
    image: eventImage.src,
    imageSrcSet: eventImage.srcSet || undefined,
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
