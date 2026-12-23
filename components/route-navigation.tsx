"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bell, Check, Droplets, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { getReports, type ReportItem } from "@/lib/reports-store";

const links = [
  ["Beranda", "/beranda"],
  ["Peta Bencana", "/peta"],
  ["Laporan Warga", "/laporan-warga-lainnya"],
  ["Laporan Saya", "/laporan-saya"],
] as const;

export default function RouteNavigation() {
  const pathname = usePathname();
  const isExcluded = pathname.startsWith("/admin") || pathname === "/login" || pathname === "/register";
  const isDashboard = pathname === "/beranda";
  const dashboardLinks = [
    ["Dashboard", "/beranda"],
    ["Lapor Bencana", "/laporan"],
    ["Laporan Saya", "/laporan-saya"],
  ] as const;
  const visibleLinks = isDashboard ? dashboardLinks : links;
  const [isNotificationsOpen, setNotificationsOpen] = useState(false);
  const [reports, setReports] = useState<ReportItem[]>([]);
  const [readIds, setReadIds] = useState<string[]>([]);
  const notificationRef = useRef<HTMLDivElement>(null);
  const notifications = useMemo(() => [
    { id: "weather-update", title: "Peringatan cuaca BMKG", detail: "Potensi hujan di Balikpapan. Waspadai genangan dan pantau kondisi sekitar.", href: null, meta: "Informasi · BMKG" },
    ...reports.slice(0, 4).map((report) => ({
      id: `report:${report.id}`,
      title: `Laporan ${report.type}`,
      detail: `${report.location} · ${report.date}`,
      href: `/laporan/${report.id}`,
      meta: report.status,
    })),
  ], [reports]);
  const unreadCount = notifications.filter((item) => !readIds.includes(item.id)).length;

  useEffect(() => {
    const refreshReports = () => setReports(getReports());
    refreshReports();
    try {
      const stored = window.localStorage.getItem("siaga_nav_read_notifications");
      if (stored) {
        const parsed: unknown = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.every((item): item is string => typeof item === "string")) setReadIds(parsed);
      }
    } catch { /* ignore unavailable local storage */ }
    window.addEventListener("siaga:reports-changed", refreshReports);
    return () => window.removeEventListener("siaga:reports-changed", refreshReports);
  }, []);

  useEffect(() => {
    if (!isNotificationsOpen) return;
    const handlePointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && !notificationRef.current?.contains(event.target)) setNotificationsOpen(false);
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setNotificationsOpen(false);
    };
    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isNotificationsOpen]);

  function markRead(id: string, read: boolean) {
    setReadIds((current) => {
      const next = read ? [...new Set([...current, id])] : current.filter((item) => item !== id);
      try { window.localStorage.setItem("siaga_nav_read_notifications", JSON.stringify(next)); } catch { /* ignore unavailable local storage */ }
      return next;
    });
  }

  function markAllRead() {
    setReadIds((current) => {
      const next = [...new Set([...current, ...notifications.map((item) => item.id)])];
      try { window.localStorage.setItem("siaga_nav_read_notifications", JSON.stringify(next)); } catch { /* ignore unavailable local storage */ }
      return next;
    });
  }

  if (isExcluded) return null;

  return (
    <header className={`siaga-topbar siaga-citizen-header${isDashboard ? " siaga-dashboard-header" : ""}`}>
      <div className="siaga-topbar-inner">
        <Link href="/beranda" className="siaga-brand siaga-dashboard-brand" aria-label="SIAGA PLUS, ke beranda warga">
          <span className="siaga-dashboard-brand-mark"><Droplets size={21} strokeWidth={2} aria-hidden="true" /></span>
          <span>SIAGA PLUS<small>Portal Warga Balikpapan</small></span>
        </Link>
        <nav aria-label="Navigasi warga" className="siaga-topnav-links siaga-dashboard-desktop-nav">
          {visibleLinks.map(([label, href]) => {
            const active = pathname === href || (href === "/laporan-warga-lainnya" && pathname.startsWith("/laporan/"));
            return <Link key={href} href={href} aria-current={active ? "page" : undefined} className={isDashboard && active ? "siaga-dashboard-nav-active" : undefined}>
              {label}
            </Link>;
          })}
        </nav>
        <div className="siaga-topbar-actions">
          <div className="siaga-notification-anchor" ref={notificationRef}>
            <button type="button" className="siaga-icon-link siaga-notification-trigger" aria-label={`Notifikasi${unreadCount ? `, ${unreadCount} belum dibaca` : ""}`} aria-haspopup="dialog" aria-expanded={isNotificationsOpen} onClick={() => setNotificationsOpen((open) => !open)}>
              <Bell size={18} strokeWidth={1.8} aria-hidden="true" />
              {unreadCount > 0 && <span className="siaga-notification-count">{unreadCount > 9 ? "9+" : unreadCount}</span>}
            </button>
            {isNotificationsOpen && <section className="siaga-notification-popover" role="dialog" aria-label="Notifikasi terbaru">
              <div className="siaga-notification-popover-heading"><div><strong>Notifikasi</strong><small>{unreadCount ? `${unreadCount} belum dibaca` : "Semua sudah dibaca"}</small></div><div>{unreadCount > 0 && <button type="button" onClick={markAllRead} aria-label="Tandai semua sudah dibaca"><Check size={16} /></button>}<button type="button" onClick={() => setNotificationsOpen(false)} aria-label="Tutup notifikasi"><X size={17} /></button></div></div>
              <div className="siaga-notification-list">{notifications.map((item) => {
                const isRead = readIds.includes(item.id);
                return <article key={item.id} className={isRead ? "is-read" : "is-unread"}>
                  {item.href ? <Link href={item.href} onClick={() => { markRead(item.id, true); setNotificationsOpen(false); }}><span className="siaga-notification-dot" /><span><strong>{item.title}</strong><small>{item.detail}</small><em>{item.meta}</em></span></Link> : <div className="siaga-notification-static"><span className="siaga-notification-dot" /><span><strong>{item.title}</strong><small>{item.detail}</small><em>{item.meta}</em></span></div>}
                  <button type="button" aria-label={isRead ? "Tandai belum dibaca" : "Tandai sudah dibaca"} title={isRead ? "Tandai belum dibaca" : "Tandai sudah dibaca"} onClick={() => markRead(item.id, !isRead)}>{isRead ? "Tandai belum dibaca" : "Tandai dibaca"}</button>
                </article>;
              })}</div>
              <Link className="siaga-notification-all" href="/notifikasi" onClick={() => setNotificationsOpen(false)}>Lihat semua notifikasi</Link>
            </section>}
          </div>
          {!isDashboard && <Link href="/laporan" className="siaga-primary-button" aria-current={pathname === "/laporan" ? "page" : undefined}>+ Buat Laporan</Link>}
          <Link href="/profil" className="siaga-avatar" aria-label="Profil">W</Link>
        </div>
        <nav aria-label="Navigasi seluler warga" className="siaga-dashboard-mobile-nav">
          {visibleLinks.map(([label, href]) => {
            const active = pathname === href || (href === "/laporan-warga-lainnya" && pathname.startsWith("/laporan/"));
            return <Link key={href} href={href} aria-current={active ? "page" : undefined}>{label}</Link>;
          })}
        </nav>
      </div>
    </header>
  );
}
