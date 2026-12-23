"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { addReport } from "@/lib/reports-store";
import { DISASTER_TYPES, type DisasterType } from "@/lib/disaster-categories";

const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/jpg"];
const MAX_SIZE = 5 * 1024 * 1024;

export default function LaporanPage() {
  const [description, setDescription] = useState("");
  const [reportType, setReportType] = useState<DisasterType>("Banjir");
  const [location, setLocation] = useState("");
  const [locationAddress, setLocationAddress] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [submittedId, setSubmittedId] = useState<string | null>(null);
  const [locationStatus, setLocationStatus] = useState<string | null>(null);
  const [isLocating, setIsLocating] = useState(false);
  const [coordinates, setCoordinates] = useState<{ latitude: number; longitude: number } | null>(null);
  const [photo, setPhoto] = useState<string | null>(null);
  const [photoError, setPhotoError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const newReport = addReport({
      type: reportType,
      location,
      address: locationAddress || location,
      description,
      photoUrl: photo,
      latitude: coordinates?.latitude,
      longitude: coordinates?.longitude,
    });

    setSubmittedId(newReport.id);
    setSubmitted(true);
    setDescription("");
    setReportType("Banjir");
    setLocation("");
    setLocationAddress("");
    setCoordinates(null);
    setPhoto(null);
    setPhotoError(null);
    setLocationStatus(null);
    if (fileInputRef.current) fileInputRef.current.value = "";

    setTimeout(() => {
      setSubmitted(false);
      setSubmittedId(null);
    }, 2500);
  }

  function handlePhotoChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;

    setPhotoError(null);

    if (!ALLOWED_TYPES.includes(file.type)) {
      setPhotoError("Format file tidak didukung. Gunakan JPG, JPEG, atau PNG.");
      return;
    }

    if (file.size > MAX_SIZE) {
      setPhotoError("Ukuran foto terlalu besar. Maksimal 5MB.");
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      setPhoto(e.target?.result as string);
    };
    reader.readAsDataURL(file);
  }

  function handleRemovePhoto() {
    setPhoto(null);
    setPhotoError(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }

  async function reverseGeocode(lat: number, lon: number): Promise<string> {
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lon}&accept-language=id`
      );
      const data = await res.json();
      const a = data.address;

      const parts = [
        a.road || a.house_number ? `${a.road || ""} ${a.house_number || ""}`.trim() : null,
        a.village || a.suburb || a.neighbourhood,
        a.city_district || a.district || a.county,
        a.city || a.town || a.municipality,
        a.state || a.region,
      ].filter(Boolean);

      return parts.join(", ") || `${lat.toFixed(6)}, ${lon.toFixed(6)}`;
    } catch {
      return `${lat.toFixed(6)}, ${lon.toFixed(6)}`;
    }
  }

  async function handleUseCurrentLocation() {
    if (!navigator.geolocation) {
      setLocationStatus("Browser Anda tidak mendukung geolokasi.");
      return;
    }

    setIsLocating(true);
    setLocationStatus(null);
    setCoordinates(null);

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        setCoordinates({ latitude, longitude });
        setLocationStatus("Mencari alamat...");
        const address = await reverseGeocode(latitude, longitude);
        setLocation(address);
        setLocationAddress(address);
        setLocationStatus("Lokasi berhasil didapatkan.");
        setIsLocating(false);
      },
      (error) => {
        setIsLocating(false);
        switch (error.code) {
          case error.PERMISSION_DENIED:
            setLocationStatus("Izin lokasi ditolak. Silakan masukkan lokasi secara manual.");
            break;
          case error.POSITION_UNAVAILABLE:
            setLocationStatus("Informasi lokasi tidak tersedia. Silakan masukkan lokasi secara manual.");
            break;
          case error.TIMEOUT:
            setLocationStatus("Permintaan lokasi habis waktu. Silakan coba lagi atau masukkan manual.");
            break;
          default:
            setLocationStatus("Gagal mendapatkan lokasi. Silakan masukkan lokasi secara manual.");
        }
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
    );
  }

  return (
    <main className="siaga-citizen-page siaga-submit-page">
          <section className="siaga-panel">
            <div className="siaga-citizen-page-banner">
              <p className="siaga-eyebrow">LAPORAN WARGA</p>
              <h1 className="mt-2 text-3xl font-semibold">Formulir Laporan Bencana</h1>
              <p className="mt-2 text-sm leading-6">Lengkapi jenis kejadian, lokasi, kronologi, dan bukti foto agar petugas dapat menindaklanjuti laporan.</p>
            </div>

            <div className="mt-6">
              <form onSubmit={handleSubmit} className="rounded-[28px] bg-[#f5f9ef] p-5 shadow-sm">
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-lime-700">
                  Buat Laporan
                </p>
                <h2 className="mt-2 text-xl font-semibold text-slate-900">Kirim laporan baru</h2>

                <div className="mt-5 space-y-4">
                  <div className="siaga-upload-field">
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/jpeg,image/png,image/jpg"
                      onChange={handlePhotoChange}
                      className="hidden"
                      id="photo-upload"
                    />

                    {photo ? (
                      <div className="relative">
                        <img
                          src={photo}
                          alt="Preview foto laporan"
                          className="w-full rounded-2xl border border-slate-200 object-cover"
                          style={{ maxHeight: "200px" }}
                        />
                        <button
                          type="button"
                          onClick={handleRemovePhoto}
                          className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-black/50 text-white transition-colors hover:bg-black/70"
                        >
                          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                          </svg>
                        </button>
                        <button
                          type="button"
                          onClick={() => fileInputRef.current?.click()}
                          className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-lime-600 hover:text-lime-700"
                        >
                          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182" />
                          </svg>
                          Ganti Foto
                        </button>
                      </div>
                    ) : (
                      <label
                        htmlFor="photo-upload"
                        className="flex cursor-pointer flex-col items-center rounded-2xl border border-dashed border-slate-300 bg-white p-6 text-center transition-colors hover:border-lime-400 hover:bg-lime-50"
                      >
                        <svg viewBox="0 0 24 24" className="h-10 w-10 text-slate-400" fill="none" stroke="currentColor" strokeWidth="1.5">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909M3.75 21h16.5A2.25 2.25 0 0022.5 18.75V5.25A2.25 2.25 0 0020.25 3H3.75A2.25 2.25 0 001.5 5.25v13.5A2.25 2.25 0 003.75 21z" />
                        </svg>
                        <p className="mt-2 text-sm font-medium text-slate-700">Klik untuk upload foto</p>
                        <p className="mt-1 text-xs text-slate-500">JPG, JPEG, PNG (maks. 5MB)</p>
                      </label>
                    )}

                    {photoError && (
                      <p className="mt-2 text-xs text-red-500">{photoError}</p>
                    )}
                  </div>

                  <label className="block siaga-description-field">
                    <span className="mb-2 block text-sm font-medium text-slate-700">Tambah Deskripsi</span>
                    <textarea
                      required
                      value={description}
                      onChange={(event) => setDescription(event.target.value)}
                      className="min-h-28 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-lime-400"
                      placeholder="Tulis kronologi singkat laporan"
                    />
                  </label>

                  <label className="block siaga-category-field">
                    <span className="mb-2 block text-sm font-medium text-slate-700">Pilih Jenis Bencana</span>
                    <select
                      value={reportType}
                      onChange={(event) => setReportType(event.target.value as DisasterType)}
                      className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-lime-400"
                    >
                      {DISASTER_TYPES.map((type) => <option key={type} value={type}>{type}</option>)}
                    </select>
                  </label>

                  <label className="block siaga-location-field">
                    <span className="mb-2 block text-sm font-medium text-slate-700">Input Lokasi</span>
                    <input
                      required
                      value={location}
                      onChange={(event) => {
                        setCoordinates(null);
                        setLocation(event.target.value);
                        setLocationAddress(event.target.value);
                      }}
                      className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-lime-400"
                      placeholder="Contoh: Jl. Jenderal Sudirman, Balikpapan Selatan"
                    />
                  </label>

                  <button
                    type="button"
                    onClick={handleUseCurrentLocation}
                    disabled={isLocating}
                    className="siaga-geolocation-field inline-flex w-full items-center justify-center gap-2 rounded-full border border-lime-300 bg-white px-4 py-2.5 text-sm font-medium text-lime-700 transition-colors hover:bg-lime-50 disabled:opacity-50"
                  >
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="3" />
                      <path d="M12 2v4m0 12v4M2 12h4m12 0h4" strokeLinecap="round" />
                    </svg>
                    {isLocating ? "Mencari lokasi..." : "Gunakan Lokasi Saat Ini"}
                  </button>

                  {locationStatus && (
                    <p className={`siaga-location-status text-xs ${locationStatus.includes("berhasil") ? "text-emerald-600" : "text-amber-600"}`}>
                      {locationStatus}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={!description.trim() || !location.trim() || !!photoError}
                    className="siaga-submit-action inline-flex w-full items-center justify-center rounded-lg px-4 py-3 text-sm font-semibold text-white transition-colors"
                  >
                    Kirim Laporan
                  </button>

                  {submitted && submittedId && (
                    <div className="siaga-submit-success rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
                    Laporan berhasil dikirim! Status: Menunggu Verifikasi.
                      <Link href={`/laporan/${submittedId}`} className="ml-1 font-semibold underline">
                        Lihat Detail
                      </Link>
                    <Link href="/laporan-saya" className="ml-3 font-semibold underline">Buka Laporan Saya</Link>
                    </div>
                  )}
                </div>
              </form>
            </div>

            <section className="mt-6 rounded-[28px] bg-[#f5f9ef] p-5 shadow-sm">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-lime-700">
                Ringkasan
              </p>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Laporan yang dikirim akan diverifikasi oleh admin sebelum ditandai sebagai &quot;Terverifikasi&quot;.
              </p>
            </section>
          </section>
    </main>
  );
}
