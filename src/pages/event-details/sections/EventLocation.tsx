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
      <div className="flex flex-col gap-stack-md rounded-card border-2 border-foreground-default bg-surface-card p-layout-section-compact lg:gap-stack-lg">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-stack-md">
          <div className="flex flex-col gap-inline-sm">
            <span className="text-caption-auxiliary text-brand-primary uppercase font-semibold">
              Localização
            </span>
            <p className="text-heading-section text-foreground-primary">
              {getDisplayText(event.address?.address)}
            </p>
            <p className="text-body-secondary text-foreground-secondary">
              {getDisplayCityAndState(
                event.address?.city,
                event.address?.state,
              )}
            </p>
          </div>
          <div className="flex w-full h-full md:items-end md:justify-end">
            {hasCoordinates && (
              <a
                className="cursor-pointer flex gap-x-inline-2xs bg-brand-primary-soft rounded-control w-fit h-fit p-inset-xs text-brand-primary font-semibold items-center transition-opacity hover:opacity-70 border-2"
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
          <Suspense
            fallback={
              <div className="h-80 animate-pulse rounded-card-featured bg-surface-hover" />
            }
          >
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
