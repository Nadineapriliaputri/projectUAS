"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { deleteOwnReport, getCurrentReportOwnerId, getReports, isReportSaved, toggleSaveReport, type ReportItem } from "@/lib/reports-store";
import { DISASTER_TYPES } from "@/lib/disaster-categories";

type Props = { view: "mine" | "community" };
const categoryFilters = ["Semua Bencana", ...DISASTER_TYPES];

function reportDateValue(date: string) {
  const match = date.match(/(\d{1,2})\s+([\p{L}]+)\s+(\d{4})/u);
  if (!match) return "";
  const months = ["januari", "februari", "maret", "april", "mei", "juni", "juli", "agustus", "september", "oktober", "november", "desember"];
  const month = months.indexOf(match[2].toLocaleLowerCase("id-ID"));
  return month < 0 ? "" : `${match[3]}-${String(month + 1).padStart(2, "0")}-${match[1].padStart(2, "0")}`;
}

export default function ReportDirectory({ view }: Props) {
  const [reports, setReports] = useState<ReportItem[]>(() => getReports());
  const [filter, setFilter] = useState(view === "mine" ? "Semua" : "Semua Bencana");
  const [query, setQuery] = useState("");
  const [date, setDate] = useState("");
  const [sort, setSort] = useState("newest");
  const [saved, setSaved] = useState<string[]>([]);
  const [ownerId, setOwnerId] = useState<string | null>(null);
  const [reportToDelete, setReportToDelete] = useState<ReportItem | null>(null);
  const [deleteNotice, setDeleteNotice] = useState("");
  useEffect(() => {
    setOwnerId(getCurrentReportOwnerId());
    setReports(getReports());
    setSaved(getReports().filter((item) => isReportSaved(item.id)).map((item) => item.id));
    const refreshReports = () => setReports(getReports());
    window.addEventListener("siaga:reports-changed", refreshReports);
    return () => window.removeEventListener("siaga:reports-changed", refreshReports);
  }, []);
  useEffect(() => {
    if (!reportToDelete) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setReportToDelete(null);
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [reportToDelete]);

  const ownReports = reports.filter((item) => ownerId !== null && item.ownerId === ownerId);
  const visible = useMemo(() => reports.filter((item) => {
    const ownReport = ownerId !== null && item.ownerId === ownerId;
    const typeMatches = view === "community"
      ? filter === "Semua Bencana" || item.type === filter
      : filter === "Semua" || (filter === "Valid" ? item.status === "Terverifikasi" : filter === "Tidak Valid" ? item.status === "Ditolak" : item.status === filter);
    const queryMatches = `${item.location} ${item.type} ${item.description}`.toLocaleLowerCase("id-ID").includes(query.toLocaleLowerCase("id-ID"));
    const dateMatches = !date || reportDateValue(item.date) === date;
    const visibleForView = view === "mine" ? ownReport : item.status === "Terverifikasi";
    return visibleForView && typeMatches && queryMatches && dateMatches;
  }).sort((a, b) => (Number(a.id) - Number(b.id)) * (sort === "newest" ? -1 : 1)), [date, filter, ownerId, query, reports, sort, view]);

  function resetFilters() {
    setFilter(view === "mine" ? "Semua" : "Semua Bencana");
    setQuery("");
    setDate("");
    setSort("newest");
  }

  function toggleSaved(id: string) {
    toggleSaveReport(id);
    setSaved((items) => items.includes(id) ? items.filter((item) => item !== id) : [...items, id]);
  }

  function confirmDeleteReport() {
    if (!reportToDelete) return;
    const deleted = deleteOwnReport(reportToDelete.id, ownerId);
    if (deleted) {
      setReports(getReports());
      setSaved((current) => current.filter((id) => id !== reportToDelete.id));
      setDeleteNotice("Laporan berhasil dihapus.");
    } else {
      setDeleteNotice("Laporan tidak dapat dihapus karena kepemilikannya tidak cocok.");
    }
    setReportToDelete(null);
    window.setTimeout(() => setDeleteNotice(""), 3500);
  }

  return (
    <main className="siaga-citizen-page siaga-directory-page">
      <div className="siaga-page-heading">
        <div><p className="siaga-eyebrow">PEMANTAUAN WARGA</p><h1>{view === "mine" ? "Laporan Saya" : "Laporan Warga"}</h1><p>{view === "mine" ? "Pantau status dan perkembangan laporan yang Anda kirim." : "Lihat informasi kejadian yang dilaporkan warga Balikpapan."}</p></div>
        {view === "mine" && <Link href="/laporan" className="siaga-button-primary">+ Buat Laporan</Link>}
      </div>
      {view === "mine" && <section className="siaga-directory-stats" aria-label="Ringkasan laporan saya">
        {[{label:"Total Laporan",count:ownReports.length,tone:"navy"},{label:"Menunggu Verifikasi",count:ownReports.filter((item)=>item.status==="Menunggu Verifikasi").length,tone:"amber"},{label:"Valid",count:ownReports.filter((item)=>item.status==="Terverifikasi").length,tone:"blue"},{label:"Tidak Valid",count:ownReports.filter((item)=>item.status==="Ditolak").length,tone:"red"}].map((item)=><article key={item.label} className={`tone-${item.tone}`}><span>{item.label}</span><b>{item.count}</b></article>)}
      </section>}
      {view === "mine" && <p className="siaga-directory-hint">Tombol hapus hanya tersedia untuk laporan yang dibuat pada sesi browser ini. Laporan lama tanpa penanda pemilik tetap aman.</p>}
      {deleteNotice && <p className="siaga-delete-notice" role="status">{deleteNotice}</p>}
      <section className="siaga-panel siaga-directory-panel">
        <div className="siaga-directory-toolbar">
          <div className="siaga-filter-tabs" aria-label={view === "mine" ? "Filter status laporan" : "Filter kategori bencana"}>
            {(view === "mine" ? ["Semua", "Menunggu Verifikasi", "Valid", "Tidak Valid"] : categoryFilters).map((item) => (
              <button type="button" key={item} className={filter === item ? "selected" : ""} onClick={() => setFilter(item)}>{item}</button>
            ))}
          </div>
          <div className="siaga-directory-controls">
            <input type="search" aria-label="Cari laporan" placeholder="Cari lokasi atau jenis bencana..." value={query} onChange={(e) => setQuery(e.target.value)} />
            <input type="date" aria-label="Filter berdasarkan tanggal" value={date} onChange={(e) => setDate(e.target.value)} />
            {view === "community" && <select aria-label="Urutkan laporan" value={sort} onChange={(e) => setSort(e.target.value)}><option value="newest">Terbaru</option><option value="oldest">Terlama</option></select>}
            <button type="button" className="siaga-button-secondary" onClick={resetFilters}>Reset</button>
          </div>
        </div>
        {view === "community" && <p className="siaga-directory-hint">Laporan terverifikasi dari warga Balikpapan. Pilih kartu untuk membuka detail.</p>}
        {visible.length ? <div className="siaga-report-grid">{visible.map((item) => (
          <article className="siaga-report-card" key={item.id}>
            {item.photoUrl ? <img src={item.photoUrl} alt={`Bukti kejadian ${item.type}`} /> : <div className="siaga-report-placeholder">SIAGA PLUS · BALIKPAPAN</div>}
            <div className="siaga-report-body">
              <div className="siaga-report-meta"><span>{item.type}</span><span className={`siaga-status siaga-status-${item.statusTone}`}>{item.status}</span></div>
              <h2>{item.location}</h2><p>{item.description}</p>
              <div className="siaga-report-foot"><small>{item.date} · {item.time}</small><div>{view === "mine" && ownerId !== null && item.ownerId === ownerId && <button type="button" className="siaga-delete-report-button" onClick={() => setReportToDelete(item)}>Hapus</button>}<button type="button" className="siaga-save-button" onClick={() => toggleSaved(item.id)} aria-pressed={saved.includes(item.id)}>{saved.includes(item.id) ? "Tersimpan" : "Simpan"}</button><Link href={`/laporan/${item.id}`}>Lihat Detail</Link></div></div>
            </div>
          </article>
        ))}</div> : <div className="siaga-empty"><span>⌕</span><h2>{view === "mine" ? "Belum ada laporan" : "Laporan tidak ditemukan"}</h2><p>{view === "mine" ? "Laporan yang Anda kirim akan muncul di sini." : "Ubah filter atau kata kunci untuk melihat laporan lain."}</p>{view === "mine" && <Link href="/laporan" className="siaga-button-primary">Kirim laporan pertama</Link>}</div>}
      </section>
      {reportToDelete && <div className="siaga-confirm-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setReportToDelete(null); }}><section className="siaga-confirm-dialog" role="alertdialog" aria-modal="true" aria-labelledby="delete-report-title" aria-describedby="delete-report-description"><p className="siaga-eyebrow">HAPUS LAPORAN</p><h2 id="delete-report-title">Hapus laporan ini?</h2><p id="delete-report-description">Apakah kamu yakin ingin menghapus laporan ini? Tindakan ini akan menghapusnya dari daftar laporan aplikasi.</p><div><button type="button" className="siaga-confirm-cancel" onClick={() => setReportToDelete(null)}>Batal</button><button type="button" className="siaga-confirm-delete" onClick={confirmDeleteReport}>Hapus</button></div></section></div>}
    </main>
  );
}
