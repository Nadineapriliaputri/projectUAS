"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Camera, CheckCircle2, ShieldCheck, UserRound } from "lucide-react";
import { ADMIN_PROFILE_EMAIL, ADMIN_SESSION_KEY, adminProfileKey, getLocalProfile, saveLocalProfile } from "@/lib/profile-store";

export default function AdminProfilePage() {
  const router = useRouter();
  const fileInput = useRef<HTMLInputElement>(null);
  const [ready, setReady] = useState(false);
  const [name, setName] = useState("Hendra Wijaya");
  const [draftName, setDraftName] = useState("Hendra Wijaya");
  const [photo, setPhoto] = useState<string | null>(null);
  const [editing, setEditing] = useState(false);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    if (window.sessionStorage.getItem(ADMIN_SESSION_KEY) !== ADMIN_PROFILE_EMAIL) {
      router.replace("/login?next=/admin/profil");
      return;
    }
    const profile = getLocalProfile(adminProfileKey(), "Hendra Wijaya");
    const timer = window.setTimeout(() => {
      setName(profile.name);
      setDraftName(profile.name);
      setPhoto(profile.photo);
      setReady(true);
    }, 0);
    return () => window.clearTimeout(timer);
  }, [router]);

  function saveProfile(nextPhoto = photo, candidateName = draftName) {
    const nextName = candidateName.trim();
    if (!nextName) { setNotice("Nama lengkap wajib diisi."); return false; }
    if (!saveLocalProfile(adminProfileKey(), { name: nextName, photo: nextPhoto })) {
      setNotice("Profil belum tersimpan. Penyimpanan browser tidak tersedia atau kapasitasnya penuh.");
      return false;
    }
    setName(nextName);
    setDraftName(nextName);
    setPhoto(nextPhoto);
    setNotice("Profil tersimpan di browser ini.");
    return true;
  }

  function handlePhoto(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) { setNotice("Pilih file foto dengan format gambar."); return; }
    if (file.size > 2 * 1024 * 1024) { setNotice("Ukuran foto maksimal 2 MB."); return; }
    const reader = new FileReader();
    reader.onload = () => {
      const nextPhoto = typeof reader.result === "string" ? reader.result : null;
      if (nextPhoto) {
        setDraftName(name);
        saveProfile(nextPhoto, name);
      }
    };
    reader.readAsDataURL(file);
    event.target.value = "";
  }

  if (!ready) return <main className="siaga-admin-page siaga-admin-profile-page"><div className="siaga-profile-loading">Memeriksa sesi Administrator…</div></main>;

  const initials = name.split(/\s+/).map((part) => part[0]).join("").slice(0, 2).toUpperCase();
  return <main className="siaga-admin-page siaga-admin-profile-page">
    <div className="siaga-admin-page-heading"><div><p className="siaga-eyebrow">AKUN ADMINISTRATOR</p><h1>Profil Admin</h1><p>Informasi profil akun Administrator SIAGA PLUS.</p></div><Link href="/admin" className="siaga-button-secondary"><ArrowLeft size={15} aria-hidden="true" />Kembali ke dashboard</Link></div>
    <section className="siaga-admin-profile-card">
      <div className="siaga-admin-profile-banner"><span><ShieldCheck size={17} aria-hidden="true" /> AKUN ADMINISTRATOR</span><p>Kelola identitas profil yang tampil di panel operasional.</p></div>
      <div className="siaga-admin-profile-layout">
        <aside className="siaga-admin-profile-identity">
          <div className="siaga-admin-profile-avatar-wrap">{photo ? <Image src={photo} alt={`Foto profil ${name}`} width={116} height={116} unoptimized /> : <span>{initials || <UserRound size={38} />}</span>}<button type="button" aria-label="Ubah foto profil" title="Ubah foto profil" onClick={() => fileInput.current?.click()}><Camera size={16} aria-hidden="true" /></button></div>
          <h2>{name}</h2><p>{ADMIN_PROFILE_EMAIL}</p><span className="siaga-admin-profile-role"><ShieldCheck size={14} aria-hidden="true" />Administrator</span>
          <input ref={fileInput} type="file" accept="image/png,image/jpeg,image/webp" onChange={handlePhoto} hidden />
          <small>JPG, PNG, atau WebP · maksimal 2 MB</small>
        </aside>
        <div className="siaga-admin-profile-details">
          <div className="siaga-admin-profile-details-heading"><div><p className="siaga-eyebrow">INFORMASI PRIBADI</p><h2>Identitas akun</h2></div>{!editing ? <button type="button" className="siaga-button-secondary" onClick={() => { setDraftName(name); setNotice(""); setEditing(true); }}>Ubah nama</button> : null}</div>
          {notice ? <p className="siaga-admin-profile-notice" role="status"><CheckCircle2 size={16} aria-hidden="true" />{notice}</p> : null}
          {editing ? <div className="siaga-admin-profile-form"><label>Nama lengkap<input value={draftName} onChange={(event) => setDraftName(event.target.value)} autoComplete="name" /></label><label>Email akun <span>Tidak dapat diubah</span><input value={ADMIN_PROFILE_EMAIL} readOnly aria-readonly="true" /></label><div><button type="button" className="siaga-button-secondary" onClick={() => { setDraftName(name); setEditing(false); setNotice(""); }}>Batal</button><button type="button" className="siaga-admin-profile-save" onClick={() => { if (saveProfile()) setEditing(false); }}>Simpan nama</button></div></div> : <dl className="siaga-admin-profile-fields"><div><dt>Nama lengkap</dt><dd>{name}</dd></div><div><dt>Email akun</dt><dd>{ADMIN_PROFILE_EMAIL}<small>Email akun tidak dapat diubah.</small></dd></div><div><dt>Peran</dt><dd>Administrator</dd></div><div><dt>Ruang kerja</dt><dd>BPBD Balikpapan</dd></div></dl>}
          <p className="siaga-admin-profile-storage-note">Perubahan nama dan foto disimpan pada browser ini. Profil belum terhubung ke layanan backend akun.</p>
        </div>
      </div>
    </section>
  </main>;
}
