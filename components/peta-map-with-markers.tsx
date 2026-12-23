"use client";

import "leaflet/dist/leaflet.css";

import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
} from "react-leaflet";
import L from "leaflet";
import { getLaporanData } from "@/lib/laporan-data";
import { getDisasterTone, type DisasterType } from "@/lib/disaster-categories";
import { getAdminReportStatus } from "@/lib/admin-report-status";

/* ─── colored marker icon ────────────────────────────────────────────────── */

function createMarkerIcon(jenisBencana: DisasterType) {
  const tone = getDisasterTone(jenisBencana);
  const colors = { flood: "#2672a5", fire: "#d9534f", landslide: "#815500" };
  const labels = { flood: "≈", fire: "♨", landslide: "▲" };
  const color = colors[tone];
  const label = labels[tone];

  return L.divIcon({
    className: "",
    iconSize: [36, 44],
    iconAnchor: [18, 44],
    popupAnchor: [0, -44],
    html: `
      <div style="
        position:relative;
        width:36px;
        height:44px;
        display:flex;
        align-items:flex-end;
        justify-content:center;
        filter:drop-shadow(0 2px 4px rgba(0,0,0,.25));
      ">
        <svg width="36" height="44" viewBox="0 0 36 44" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M18 0C8.06 0 0 8.06 0 18c0 12.6 18 26 18 26s18-13.4 18-26C36 8.06 27.94 0 18 0z"
                fill="${color}" stroke="white" stroke-width="2"/>
          <circle cx="18" cy="18" r="9" fill="white" opacity=".9"/>
          <text x="18" y="23" text-anchor="middle" font-size="14" font-weight="700">${label}</text>
        </svg>
      </div>
    `,
  });
}

/* ─── main component ─────────────────────────────────────────────────────── */

const center: [number, number] = [-1.2379, 116.8529];

export default function PetaMapWithMarkers({ height = 520, categoryFilter = "Semua", statusFilter = "Semua", verifiedOnly = true }: { height?: number; categoryFilter?: DisasterType | "Semua"; statusFilter?: string; verifiedOnly?: boolean }) {
  const laporanData = getLaporanData({ verifiedOnly }).filter((report) =>
    (categoryFilter === "Semua" || report.jenisBencana === categoryFilter) &&
    (statusFilter === "Semua" || (verifiedOnly ? report.status : getAdminReportStatus(report.status)) === statusFilter)
  );
  return (
    <MapContainer
      center={center}
      zoom={11}
      style={{ height: `${height}px`, width: "100%" }}
    >
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

      {laporanData.map((laporan) => (
        <Marker
          key={laporan.id}
          position={[laporan.latitude, laporan.longitude]}
          icon={createMarkerIcon(laporan.jenisBencana)}
        >
          <Popup maxWidth={300} className="siaga-popup">
            <div style={{ fontSize: 13, lineHeight: 1.6 }}>
              <p
                style={{
                  fontWeight: 700,
                  fontSize: 14,
                  marginBottom: 6,
                  color: "#1e293b",
                }}
              >
                {laporan.namaLokasi}
              </p>
              <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <tbody>
                  <tr>
                    <td style={{ color: "#64748b", paddingRight: 8, whiteSpace: "nowrap" }}>Jenis</td>
                    <td style={{ fontWeight: 600 }}>{laporan.jenisBencana}</td>
                  </tr>
                  <tr>
                    <td style={{ color: "#64748b", paddingRight: 8 }}>Keparahan</td>
                    <td style={{ fontWeight: 600 }}>{laporan.tingkatKeparahan}</td>
                  </tr>
                  <tr>
                    <td style={{ color: "#64748b", paddingRight: 8 }}>Status</td>
                    <td>
                      <span
                        style={{
                          display: "inline-block",
                          padding: "1px 8px",
                          borderRadius: 999,
                          fontSize: 11,
                          fontWeight: 600,
                          backgroundColor:
                            laporan.status === "Terverifikasi"
                              ? "#ecf0ff"
                              : "#ffeedc",
                          color:
                            laporan.status === "Terverifikasi"
                              ? "#243147"
                              : "#815500",
                        }}
                      >
                        {verifiedOnly ? laporan.status : getAdminReportStatus(laporan.status)}
                      </span>
                    </td>
                  </tr>
                  <tr>
                    <td style={{ color: "#64748b", paddingRight: 8 }}>Waktu</td>
                    <td>{laporan.waktuLaporan}</td>
                  </tr>
                </tbody>
              </table>
              <p style={{ marginTop: 8, color: "#475569" }}>
                {laporan.deskripsi}
              </p>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
