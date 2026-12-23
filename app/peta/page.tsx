"use client";

import dynamic from "next/dynamic";
import {
  getLaporanStats,
  type LaporanStats,
} from "@/lib/laporan-data";
import MapLegend from "@/components/ui/map-legend";

const PetaMapWithMarkers = dynamic(
  () => import("@/components/peta-map-with-markers"),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[520px] items-center justify-center rounded-[24px] border border-slate-200 bg-slate-50 text-sm text-slate-400">
        Memuat peta...
      </div>
    ),
  }
);

const statCards: { label: string; key: keyof LaporanStats; color: string }[] =
  [
    { label: "Total Laporan", key: "total", color: "bg-slate-800" },
    { label: "Banjir", key: "banjir", color: "bg-blue-500" },
    { label: "Kebakaran", key: "kebakaran", color: "bg-red-500" },
    { label: "Longsor", key: "longsor", color: "bg-amber-700" },
  ];

export default function PetaPage() {
  const stats = getLaporanStats();

  return (
    <main className="siaga-citizen-page siaga-map-page">
          <section className="siaga-panel">

            <div className="mb-6 siaga-citizen-page-banner">
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-lime-700">
                Peta Bencana
              </p>

              <h1 className="text-2xl font-semibold text-slate-900">
                Peta Sebaran Bencana Balikpapan
              </h1>

              <p className="mt-2 text-sm text-slate-500">
                Pantau kondisi wilayah secara langsung.
              </p>
            </div>

            {/* ringkasan laporan */}
            <div className="mb-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {statCards.map((card) => (
                <div
                  key={card.key}
                  className="flex items-center gap-3 rounded-2xl bg-[#f5f9ef] px-4 py-3"
                >
                  <span
                    className={`h-2.5 w-2.5 shrink-0 rounded-full ${card.color}`}
                  />
                  <div>
                    <p className="text-lg font-bold leading-tight text-slate-900">
                      {stats[card.key]}
                    </p>
                    <p className="text-xs text-slate-500">{card.label}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mb-4"><MapLegend /></div>

            <div className="overflow-hidden rounded-[24px] border border-slate-200">
              <PetaMapWithMarkers />
            </div>

          </section>
    </main>
  );
}
