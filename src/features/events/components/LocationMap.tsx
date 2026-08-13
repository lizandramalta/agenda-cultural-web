import { useMemo } from "react";
import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";

type LocationMapProps = {
  latitude: number;
  longitude: number;
  name?: string;
};

export function LocationMap({ latitude, longitude, name }: LocationMapProps) {
  const position = useMemo<[number, number]>(
    () => [latitude, longitude],
    [latitude, longitude],
  );

  return (
    <div className="h-80 w-full overflow-hidden rounded-card-featured">
      <MapContainer
        center={position}
        zoom={15}
        dragging={false}
        scrollWheelZoom={false}
        touchZoom={false}
        doubleClickZoom={false}
        boxZoom={false}
        keyboard={false}
        zoomControl={false}
        className="h-full w-full"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <Marker position={position}>{name && <Popup>{name}</Popup>}</Marker>
      </MapContainer>
    </div>
  );
}
