import { getReports } from "@/lib/reports-store";
import type { DisasterType } from "@/lib/disaster-categories";

/** A map-ready projection of the same report store used by citizen/admin pages. */
export type Laporan = {
  id: string;
  latitude: number;
  longitude: number;
  namaLokasi: string;
  jenisBencana: DisasterType;
  tingkatKeparahan: string;
  status: string;
  waktuLaporan: string;
  deskripsi: string;
};

export function getLaporanData({ verifiedOnly = false }: { verifiedOnly?: boolean } = {}): Laporan[] {
  return getReports()
    .filter((report) => !verifiedOnly || report.status === "Terverifikasi")
    .filter((report) => report.latitude !== 0 && report.longitude !== 0 && Number.isFinite(report.latitude) && Number.isFinite(report.longitude))
    .map((report) => ({
      id: report.id,
      latitude: report.latitude,
      longitude: report.longitude,
      namaLokasi: report.location,
      jenisBencana: report.type,
      tingkatKeparahan: report.tingkatKeparahan,
      status: report.status,
      waktuLaporan: `${report.date} ${report.time}`,
      deskripsi: report.description,
    }));
}

/** Kept for existing consumers; call getLaporanData for refreshed client state. */
export const laporanData = getLaporanData();

export type LaporanStats = {
  total: number;
  banjir: number;
  kebakaran: number;
  longsor: number;
};

export function getLaporanStats(): LaporanStats {
  const reports = getReports();
  return {
    total: reports.length,
    banjir: reports.filter((report) => report.type === "Banjir").length,
    kebakaran: reports.filter((report) => report.type === "Kebakaran").length,
    longsor: reports.filter((report) => report.type === "Longsor").length,
  };
}
