"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { ADMIN_PROFILE_EMAIL, adminProfileKey, getLocalProfile } from "@/lib/profile-store";

export default function AdminAccountLink({ placement = "sidebar" }: { placement?: "sidebar" | "topbar" }) {
  const [profile, setProfile] = useState(() => ({ name: "Hendra Wijaya", photo: null as string | null }));
  useEffect(() => {
    const sync = () => setProfile(getLocalProfile(adminProfileKey(ADMIN_PROFILE_EMAIL), "Hendra Wijaya"));
    sync();
    window.addEventListener("siaga:profile-changed", sync);
    window.addEventListener("storage", sync);
    return () => { window.removeEventListener("siaga:profile-changed", sync); window.removeEventListener("storage", sync); };
  }, []);
  const initials = profile.name.split(/\s+/).map((part) => part[0]).join("").slice(0, 2).toUpperCase();
  return <Link href="/admin/profil" className={`siaga-admin-account-link is-${placement}`} aria-label={`Profil Administrator, ${profile.name}`}>
    <span className="siaga-admin-account-avatar">{profile.photo ? <Image src={profile.photo} alt="" width={36} height={36} unoptimized /> : initials}</span>
    <span className="siaga-admin-account-copy"><b>{profile.name}</b><small>Administrator</small></span>
  </Link>;
}
