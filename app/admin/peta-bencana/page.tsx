"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { DISASTER_TYPES, getDisasterTone, type DisasterType } from "@/lib/disaster-categories";
import { getLaporanStats, type LaporanStats } from "@/lib/laporan-data";
import { ADMIN_REPORT_STATUSES, type AdminReportStatus } from "@/lib/admin-report-status";

const Map = dynamic(() => import("@/components/peta-map-with-markers"), {
  ssr: false,
  loading: () => <div className="siaga-map-loading">Memuat peta sebaran bencana…</div>,
});

export default function AdminPetaBencanaPage() {
  const [category, setCategory] = useState<DisasterType | "Semua">("Semua");
  const [status, setStatus] = useState<"Semua" | AdminReportStatus>("Semua");
  const stats = getLaporanStats();
  const cards: { label: string; key: keyof LaporanStats }[] = [
    { label: "Total Laporan", key: "total" },
    { label: "Banjir", key: "banjir" },
    { label: "Kebakaran", key: "kebakaran" },
    { label: "Longsor", key: "longsor" },
  ];

  return <main className="siaga-admin-page">
    <div className="siaga-admin-page-heading"><div><p className="siaga-eyebrow">PUSAT PEMANTAUAN</p><h1>Peta Bencana</h1><p>Peta sebaran laporan kejadian di Kota Balikpapan.</p></div><a className="siaga-button-secondary" href="/peta">Buka Tampilan Warga</a></div>
    <section className="siaga-map-stats">{cards.map((card) => <article key={card.key}><small>{card.label}</small><b>{stats[card.key]}</b></article>)}</section>
    <section className="siaga-panel siaga-map-filters"><label>Jenis bencana<select value={category} onChange={(event) => setCategory(event.target.value as DisasterType | "Semua")}><option value="Semua">Semua kategori</option>{DISASTER_TYPES.map((type) => <option key={type}>{type}</option>)}</select></label><label>Status laporan<select value={status} onChange={(event) => setStatus(event.target.value as "Semua" | AdminReportStatus)}><option value="Semua">Semua status</option>{ADMIN_REPORT_STATUSES.map((item) => <option key={item} value={item}>{item}</option>)}</select></label><button type="button" className="siaga-button-secondary" onClick={() => { setCategory("Semua"); setStatus("Semua"); }}>Reset Filter</button></section>
    <section className="siaga-panel"><div className="siaga-panel-heading"><div><h2>Sebaran Kejadian</h2><p>Peta admin dapat meninjau seluruh status laporan untuk proses verifikasi.</p></div><div className="siaga-map-legend">{DISASTER_TYPES.map((type) => <span key={type}><i className={getDisasterTone(type)}/> {type}</span>)}</div></div><div className="siaga-map-frame"><Map categoryFilter={category} statusFilter={status} verifiedOnly={false} /></div></section>
  </main>;
}
