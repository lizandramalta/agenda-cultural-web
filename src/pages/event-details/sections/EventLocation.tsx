import { Map } from "lucide-react";
import { lazy, Suspense } from "react";
import type { EventData } from "@/features/events";
import { PageContainer } from "@/shared/layout";
const LocationMap = lazy(() =>
  import("@/features/events/components/LocationMap").then((module) => ({
    default: module.LocationMap,
  })),
);
type Props = {
  event: EventData;
};
const getDisplayCityAndState = (city?: string, state?: string) => {
  const location = [city, state].filter(Boolean).join(" - ");
  return location || "Não informado";
};
const getDisplayText = (value?: string) => value?.trim() || "Não informado";
export function EventLocation({ event }: Props) {
  const latitude = event?.address?.latitude;
  const longitude = event?.address?.longitude;
  const hasCoordinates = latitude != null && longitude != null;
  const mapsQuery = encodeURIComponent(`${latitude},${longitude}`);
  return (
    <PageContainer>
      <div>
        <div>
          <div>
            <span>Localização</span>
            <p>{getDisplayText(event.address?.address)}</p>
            <p>
              {getDisplayCityAndState(
                event.address?.city,
                event.address?.state,
              )}
            </p>
          </div>
          <div>
            {hasCoordinates && (
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${mapsQuery}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Abrir no mapa
                <Map size={16} />
              </a>
            )}
          </div>
        </div>
        {hasCoordinates && (
          <Suspense fallback={<div />}>
            <LocationMap
              latitude={latitude}
              longitude={longitude}
              name={event.name}
            />
          </Suspense>
        )}
      </div>
    </PageContainer>
  );
}
