"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Droplets } from "lucide-react";
import AdminAccountLink from "@/components/admin-account-link";

const groups = [
  { title: "MENU UTAMA", items: [["Dashboard", "/admin"], ["Laporan Warga", "/admin/laporan"], ["Peta Bencana", "/admin/peta-bencana"]] },
  { title: "PEMANTAUAN", items: [["Informasi Cuaca", "/admin/informasi-cuaca"], ["Riwayat Cuaca", "/admin/riwayat-cuaca"]] },
  { title: "MANAJEMEN", items: [["Verifikasi Laporan", "/admin/verifikasi"], ["Kelola Pengguna", "/admin/pengguna"], ["Statistik", "/admin/statistik"]] },
] as const;

export default function AdminSidebar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        className="siaga-admin-menu-toggle"
        aria-label={isOpen ? "Tutup navigasi" : "Buka navigasi"}
        aria-expanded={isOpen}
        onClick={() => setIsOpen((open) => !open)}
      >
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path strokeLinecap="round" d="M4 6h16M4 12h16M4 18h16" /></svg>
      </button>
      {isOpen ? <button className="siaga-admin-backdrop" type="button" aria-label="Tutup navigasi" onClick={() => setIsOpen(false)} /> : null}
      <aside className={`siaga-admin-sidebar${isOpen ? " is-open" : ""}`}>
      <button type="button" className="siaga-admin-drawer-close" aria-label="Tutup navigasi" onClick={() => setIsOpen(false)}>
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path strokeLinecap="round" d="m6 6 12 12M18 6 6 18" /></svg>
      </button>
      <Link href="/admin" className="siaga-admin-brand">
        <span className="siaga-admin-brand-mark"><Droplets size={21} strokeWidth={2} aria-hidden="true" /></span>
        <span>SIAGA <b>PLUS</b><small>BPBD BALIKPAPAN</small></span>
      </Link>
      <div className="siaga-admin-role"><span className="siaga-online-dot" />PANEL ADMINISTRATOR</div>
      <nav aria-label="Navigasi administrator" className="siaga-admin-nav">
        {groups.map((group) => (
          <section key={group.title}>
            <h2>{group.title}</h2>
            {group.items.map(([label, href]) => {
              const active = href === "/admin" ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);
              return <Link key={href} href={href} className={active ? "active" : ""} aria-current={active ? "page" : undefined} onClick={() => setIsOpen(false)}><span className="siaga-nav-mark" />{label}</Link>;
            })}
          </section>
        ))}
      </nav>
      <AdminAccountLink placement="sidebar" />
      </aside>
    </>
  );
}
