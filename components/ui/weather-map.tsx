"use client";

import "leaflet/dist/leaflet.css";

import { MapContainer, CircleMarker, Popup, TileLayer } from "react-leaflet";
import { getReports } from "@/lib/reports-store";
import { getDisasterTone, type DisasterTone } from "@/lib/disaster-categories";

type MapPoint = {
  id: string;
  label: string;
  type: DisasterTone | "balikpapan";
  position: [number, number];
  color: string;
};

const center: [number, number] = [-1.2379, 116.8529];

const colorByTone: Record<DisasterTone, string> = { flood: "#2672a5", fire: "#d9534f", landslide: "#815500" };

const points: MapPoint[] = [
  {
    id: "balikpapan",
    label: "Balikpapan",
    type: "balikpapan",
    position: [-1.2379, 116.8529],
    color: "#22c55e",
  },
  ...getReports().filter((report) => report.status === "Terverifikasi" && report.latitude !== 0 && report.longitude !== 0).map((report) => {
    const tone = getDisasterTone(report.type);
    return { id: report.id, label: `${report.type} · ${report.location}`, type: tone, position: [report.latitude, report.longitude] as [number, number], color: colorByTone[tone] };
  }),
];

export default function WeatherMap() {
  return (
    <MapContainer
      center={center}
      zoom={11}
      scrollWheelZoom={false}
      className="h-full w-full"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {points.map((point) => (
        <CircleMarker
          key={point.id}
          center={point.position}
          radius={point.type === "balikpapan" ? 10 : 8}
          pathOptions={{
            color: point.color,
            fillColor: point.color,
            fillOpacity: point.type === "balikpapan" ? 0.9 : 0.55,
            weight: point.type === "balikpapan" ? 3 : 2,
          }}
        >
          <Popup>{point.label}</Popup>
        </CircleMarker>
      ))}
    </MapContainer>
  );
}
