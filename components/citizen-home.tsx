"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, ArrowUpRight, Megaphone, MapPin, Waves } from "lucide-react";
import WeatherDashboardClient from "@/components/weather-dashboard-client";
import { getReports, type ReportItem } from "@/lib/reports-store";
import { DISASTER_TYPES, getDisasterTone } from "@/lib/disaster-categories";

const Map = dynamic(() => import("@/components/peta-map-with-markers"), {
  ssr: false,
  loading: () => <div className="siaga-dashboard-map-loading">Memuat peta Balikpapan…</div>,
});

export default function CitizenHome() {
  const [reports, setReports] = useState<ReportItem[]>([]);

  useEffect(() => {
    const syncVerifiedReports = () => {
      setReports(getReports().filter((report) => report.status === "Terverifikasi").slice(0, 3));
    };

    syncVerifiedReports();
    window.addEventListener("siaga:reports-changed", syncVerifiedReports);
    window.addEventListener("storage", syncVerifiedReports);
    return () => {
      window.removeEventListener("siaga:reports-changed", syncVerifiedReports);
      window.removeEventListener("storage", syncVerifiedReports);
    };
  }, []);

  return (
    <main className="siaga-citizen-page siaga-dashboard-page">
      <section className="siaga-dashboard-welcome">
        <div className="siaga-dashboard-welcome-copy">
          <span className="siaga-dashboard-welcome-label"><Megaphone size={15} aria-hidden="true" />Layanan Siaga Bencana Masyarakat</span>
          <h1>Halo, Warga Siaga!</h1>
          <p>Pantau cuaca Balikpapan, sebaran bencana terverifikasi, dan laporkan kejadian darurat dengan cepat.</p>
        </div>
        <Link href="/laporan" className="siaga-dashboard-report-cta">
          <MapPin size={18} aria-hidden="true" />
          Laporkan Bencana
        </Link>
      </section>

      <section className="siaga-dashboard-overview" aria-label="Informasi cuaca dan peta bencana">
        <WeatherDashboardClient />

        <article className="siaga-dashboard-map-card">
          <div className="siaga-dashboard-section-heading">
            <div>
              <div className="siaga-dashboard-map-title-row">
                <h2>Peta Sebaran Bencana</h2>
                <span>Data laporan</span>
              </div>
              <p>Titik kejadian di Balikpapan. Pilih marker untuk melihat detail laporan.</p>
            </div>
            <Link href="/peta" className="siaga-dashboard-map-link">Perbesar peta <ArrowUpRight size={15} aria-hidden="true" /></Link>
          </div>

          <div className="siaga-dashboard-map-legend" aria-label="Keterangan peta">
            {DISASTER_TYPES.map((type) => <span key={type}><i className={`is-${getDisasterTone(type)}`} />{type}</span>)}
          </div>

          <div className="siaga-dashboard-map-frame">
            <Map height={264} />
          </div>

          {reports[0] ? (
            <Link href={`/laporan/${reports[0].id}`} className="siaga-dashboard-featured-report">
              {reports[0].photoUrl ? <img src={reports[0].photoUrl} alt="" loading="lazy" /> : <span className="siaga-dashboard-featured-placeholder"><Waves size={22} aria-hidden="true" /></span>}
              <span className="siaga-dashboard-featured-copy">
                <span className="siaga-dashboard-featured-meta"><b>{reports[0].type}</b><small>{reports[0].date}</small></span>
                <strong>{reports[0].location}</strong>
                <small>{reports[0].description}</small>
              </span>
              <ArrowRight className="siaga-dashboard-featured-arrow" size={17} aria-hidden="true" />
            </Link>
          ) : null}
        </article>
      </section>

      <section className="siaga-dashboard-reports" aria-labelledby="siaga-latest-reports-title">
        <div className="siaga-dashboard-section-heading">
          <div>
            <h2 id="siaga-latest-reports-title">Laporan Bencana Terbaru</h2>
            <p>Laporan terverifikasi terbaru di Balikpapan.</p>
          </div>
          <Link href="/laporan-warga-lainnya" className="siaga-dashboard-all-reports">Lihat laporan lainnya <ArrowRight size={15} aria-hidden="true" /></Link>
        </div>

        {reports.length ? (
          <div className="siaga-dashboard-report-grid">
            {reports.map((report) => (
              <Link href={`/laporan/${report.id}`} className="siaga-dashboard-report-card" key={report.id}>
                {report.photoUrl ? <img className="siaga-dashboard-report-image" src={report.photoUrl} alt={`Foto laporan ${report.type}`} loading="lazy" /> : <div className="siaga-dashboard-report-placeholder"><Waves size={28} aria-hidden="true" /><span>SIAGA PLUS · BALIKPAPAN</span></div>}
                <span className="siaga-dashboard-report-body">
                  <span className="siaga-dashboard-report-meta">
                    <span className="siaga-dashboard-report-tags"><b>{report.type}</b><span className={`siaga-dashboard-status siaga-status-${report.statusTone}`}>{report.status}</span></span>
                    <time>{report.date}</time>
                  </span>
                  <strong>{report.address.split(",")[0] || report.location}</strong>
                  <span className="siaga-dashboard-report-description">{report.description}</span>
                  <span className="siaga-dashboard-report-district">{report.location}</span>
                </span>
              </Link>
            ))}
          </div>
        ) : (
          <div className="siaga-dashboard-empty-reports">Belum ada laporan terverifikasi.</div>
        )}
      </section>
    </main>
  );
}
