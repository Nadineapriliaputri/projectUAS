"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { getReports, getDisasterStats, type ReportItem } from "@/lib/reports-store";
import { adminPenggunaData } from "@/lib/admin-data";
import { getAdminReportStatus } from "@/lib/admin-report-status";
import AdminDashboardWeatherSummary from "@/components/admin-dashboard-weather-summary";

const MapPreview = dynamic(() => import("@/components/peta-map-with-markers"), { ssr: false, loading: () => <div className="siaga-admin-map-loading">Memuat peta laporan…</div> });

const chartDataConfig = [
  { label: "Terverifikasi", status: "Terverifikasi", color: "bg-sky-700" },
  { label: "Menunggu Verifikasi", status: "Menunggu Verifikasi", color: "bg-amber-500" },
];

export default function AdminDashboard() {
  const [reports, setReports] = useState<ReportItem[]>(() => getReports());
  useEffect(() => {
    const sync = () => setReports(getReports());
    window.addEventListener("siaga:reports-changed", sync);
    window.addEventListener("storage", sync);
    return () => { window.removeEventListener("siaga:reports-changed", sync); window.removeEventListener("storage", sync); };
  }, []);
  const disasterStats = getDisasterStats();
  const totalLaporan = reports.length;
  const totalPengguna = adminPenggunaData.length;
  const terverifikasi = reports.filter((l) => getAdminReportStatus(l.status) === "Terverifikasi").length;
  const menungguVerifikasi = reports.filter((l) => getAdminReportStatus(l.status) === "Menunggu Verifikasi").length;

  const chartData = chartDataConfig.map((c) => ({
    ...c,
    value: reports.filter((r) => getAdminReportStatus(r.status) === c.status).length,
  }));
  const maxValue = Math.max(...chartData.map((d) => d.value), 1);

  return (
    <div className="siaga-admin-page siaga-admin-stack">
      <section className="siaga-admin-welcome">
        <div><p className="siaga-eyebrow">DASHBOARD OPERASIONAL · BPBD BALIKPAPAN</p><h1>Ringkasan SIAGA PLUS</h1><p>Pusat pantau laporan warga, status verifikasi, dan kondisi wilayah.</p></div>
        <a href="/admin/laporan">Buka daftar laporan <span aria-hidden="true">→</span></a>
      </section>

      <div className="siaga-admin-stat-grid">
        <StatCard title="Total Laporan" value={totalLaporan} tone="navy" />
        <StatCard title="Total Pengguna" value={totalPengguna} tone="sky" />
        <StatCard title="Menunggu Verifikasi" value={menungguVerifikasi} tone="amber" />
        <StatCard title="Terverifikasi" value={terverifikasi} tone="emerald" />
      </div>

      <section className="siaga-admin-type-overview" aria-label="Ringkasan jenis bencana">
        <div><p className="siaga-eyebrow">JENIS BENCANA</p><h2>Ringkasan kategori laporan</h2></div>
        <div>{disasterStats.map((item) => <article key={item.type} className={`type-${item.type.toLocaleLowerCase("id-ID")}`}><span>{item.type}</span><b>{item.count}</b></article>)}</div>
      </section>

      <div className="siaga-admin-dashboard-grid">
      <section className="siaga-admin-status-panel">
        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-lime-700">
          Status Laporan
        </p>
        <h2 className="mt-2 text-xl font-semibold text-slate-900">Grafik Status Laporan</h2>

        <div className="mt-6 space-y-4">
          {chartData.map((item) => (
            <div key={item.label} className="flex items-center gap-4">
              <span className="w-36 text-sm font-medium text-slate-700">{item.label}</span>
              <div className="flex-1">
                <div className="h-8 rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className={`h-full rounded-full ${item.color} transition-all duration-500`}
                    style={{ width: `${maxValue > 0 ? (item.value / maxValue) * 100 : 0}%` }}
                  />
                </div>
              </div>
              <span className="w-10 text-right text-sm font-semibold text-slate-900">{item.value}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="siaga-admin-recent-panel">
        <div className="siaga-admin-recent-heading"><div><p className="siaga-eyebrow">AKTIVITAS TERKINI</p><h2>5 Laporan Terakhir</h2></div><a href="/admin/laporan">Lihat semua →</a></div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500">
                <th className="pb-3 pr-4 font-medium">ID</th>
                <th className="pb-3 pr-4 font-medium">Pelapor</th>
                <th className="pb-3 pr-4 font-medium">Lokasi</th>
                <th className="pb-3 pr-4 font-medium">Jenis</th>
                <th className="pb-3 pr-4 font-medium">Tanggal</th>
                <th className="pb-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {reports.slice(0, 5).map((laporan) => (
                <tr key={laporan.id} className="border-b border-slate-100 last:border-0">
                  <td className="py-3 pr-4 font-medium text-slate-900">{laporan.id}</td>
                  <td className="py-3 pr-4 text-slate-700">{laporan.namaPelapor}</td>
                  <td className="py-3 pr-4 text-slate-700">{laporan.location}</td>
                  <td className="py-3 pr-4 text-slate-700">{laporan.type}</td>
                  <td className="py-3 pr-4 text-slate-500">{laporan.date}</td>
                  <td className="py-3">
                    <StatusBadge status={laporan.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      </div>

      <div className="siaga-admin-monitoring-grid">
        <section className="siaga-admin-monitor-card siaga-admin-map-preview"><div className="siaga-admin-monitor-heading"><div><p className="siaga-eyebrow">SEBARAN KEJADIAN</p><h2>Peta laporan bencana</h2></div><a href="/admin/peta-bencana">Buka peta <span aria-hidden="true">→</span></a></div><p>Titik laporan yang memiliki koordinat di Balikpapan.</p><div className="siaga-admin-map-preview-frame"><MapPreview height={270} verifiedOnly={false} /></div></section>
        <AdminDashboardWeatherSummary />
      </div>
    </div>
  );
}

function StatCard({ title, value, tone }: { title: string; value: number; tone: string }) {
  return (
    <div className={`siaga-admin-stat-card tone-${tone}`}>
      <small>{title}</small>
      <strong>{value}</strong>
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const displayStatus = getAdminReportStatus(status);
  const colorMap: Record<string, string> = {
    "Terverifikasi": "bg-sky-100 text-sky-800",
    "Menunggu Verifikasi": "bg-amber-100 text-amber-700",
  };

  return (
    <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${colorMap[displayStatus]}`}>
      {displayStatus}
    </span>
  );
}
