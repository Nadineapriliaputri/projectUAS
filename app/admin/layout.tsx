import AdminSidebar from "@/components/admin-sidebar";
import Link from "next/link";
import { CloudSun, ShieldAlert } from "lucide-react";
import AdminAccountLink from "@/components/admin-account-link";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="siaga-admin-frame">
      <div className="siaga-admin-layout">
        <AdminSidebar />
        <div className="siaga-admin-main">
          <header className="siaga-admin-topbar">
            <div className="siaga-admin-topbar-title"><span>SIAGA PLUS <i>/</i> BPBD BALIKPAPAN</span><strong>Panel Pemantauan Bencana</strong></div>
            <div className="siaga-admin-topbar-actions">
              <Link href="/admin/verifikasi"><ShieldAlert size={16} aria-hidden="true" /> Verifikasi Laporan</Link>
              <Link href="/admin/informasi-cuaca"><CloudSun size={16} aria-hidden="true" /> Informasi BMKG</Link>
              <AdminAccountLink placement="topbar" />
            </div>
          </header>
          <div className="siaga-admin-content">{children}</div>
        </div>
      </div>
    </main>
  );
}
