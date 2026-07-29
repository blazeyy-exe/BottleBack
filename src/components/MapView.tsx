import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, useMap } from "react-leaflet";
import L from "leaflet";

export interface Station {
  id: string;
  name: string;
  lat: number;
  lng: number;
  status: string;
  storage: number;
  distance: string;
  hours: string;
}

const pinIcon = L.divIcon({
  className: "",
  html: '<div class="leaflet-pin pin-bounce"></div>',
  iconSize: [28, 28],
  iconAnchor: [14, 26],
});

function Recenter({ center }: { center: [number, number] }) {
  const map = useMap();
  useEffect(() => {
    map.setView(center, 13);
  }, [center, map]);
  return null;
}

export default function MapView({
  stations,
  onSelect,
}: {
  stations: Station[];
  onSelect: (s: Station) => void;
}) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return <div className="h-full w-full bg-surface" />;

  return (
    <MapContainer
      center={[27.7172, 85.324]}
      zoom={13}
      zoomControl={false}
      className="h-full w-full"
      attributionControl={true}
    >
      <TileLayer
        url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="https://openstreetmap.org/copyright">OpenStreetMap</a>'
      />
      <Recenter center={[27.7172, 85.324]} />
      {stations.map((s) => (
        <Marker
          key={s.id}
          position={[s.lat, s.lng]}
          icon={pinIcon}
          eventHandlers={{ click: () => onSelect(s) }}
        />
      ))}
    </MapContainer>
  );
}
