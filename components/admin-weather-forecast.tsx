"use client";

import { useEffect, useMemo, useState } from "react";
import { Cloud, CloudRain, CloudSun } from "lucide-react";
import WeatherLocationPicker, { type WeatherLocation } from "@/components/weather-location-picker";

type Row = Record<string, unknown>;
type Forecast = { time: string; condition: string; temperature: string; humidity: string; wind: string; code?: number };
type AreaWeather = { location: WeatherLocation; rows: Forecast[] };

function rowsFrom(payload: unknown): Row[] {
  if (!payload || typeof payload !== "object") return [];
  const data = (payload as { data?: unknown }).data;
  const area = Array.isArray(data) ? data.find((item) => item && typeof item === "object") : null;
  const groups = area && typeof area === "object" ? (area as { cuaca?: unknown }).cuaca : null;
  return Array.isArray(groups) ? groups.flatMap((group) => Array.isArray(group) ? group : [group]).filter((row): row is Row => !!row && typeof row === "object") : [];
}

function normalizeRows(rows: Row[]): Forecast[] {
  return rows.slice(0, 12).map((row) => ({
    time: typeof row.local_datetime === "string" ? row.local_datetime : typeof row.datetime === "string" ? row.datetime : "Waktu tidak tersedia",
    condition: String(row.weather_desc ?? row.weather_desc_en ?? "Kondisi tidak tersedia"),
    temperature: typeof row.t === "number" || typeof row.t === "string" ? `${row.t}°C` : "—",
    humidity: typeof row.hu === "number" || typeof row.hu === "string" ? `${row.hu}%` : "—",
    wind: typeof row.ws === "number" || typeof row.ws === "string" ? `${row.ws} km/jam` : "—",
    code: typeof row.weather === "number" ? row.weather : undefined,
  }));
}

function timeLabel(value: string) {
  const match = value.match(/[T ](\d{2}:\d{2})/);
  return match ? `${match[1]} WITA` : value;
}

async function loadArea(location: WeatherLocation, signal: AbortSignal): Promise<AreaWeather | null> {
  try {
    const response = await fetch(`/api/weather?adm4=${encodeURIComponent(location.adm4)}`, { signal });
    if (!response.ok) return null;
    const rows = normalizeRows(rowsFrom(await response.json()));
    return rows.length ? { location, rows } : null;
  } catch (error) {
    if (signal.aborted) throw error;
    return null;
  }
}

export default function AdminWeatherForecast() {
  const [locations, setLocations] = useState<WeatherLocation[]>([]);
  const [areas, setAreas] = useState<AreaWeather[]>([]);
  const [adm4, setAdm4] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [clock, setClock] = useState(() => new Date());

  useEffect(() => {
    const timer = window.setInterval(() => setClock(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      try {
        const response = await fetch("/api/locations", { signal: controller.signal });
        if (!response.ok) throw new Error("Gagal memuat daftar kelurahan.");
        const payload: unknown = await response.json();
        if (!Array.isArray(payload)) throw new Error("Format daftar kelurahan tidak dikenali.");
        const items = payload.filter((item): item is WeatherLocation => !!item && typeof item.name === "string" && typeof item.adm4 === "string" && typeof item.district === "string");
        if (!items.length) throw new Error("Daftar kelurahan kosong.");
        setLocations(items);
        const results: AreaWeather[] = [];
        for (let index = 0; index < items.length; index += 6) {
          const batch = await Promise.all(items.slice(index, index + 6).map((location) => loadArea(location, controller.signal)));
          results.push(...batch.filter((item): item is AreaWeather => item !== null));
        }
        if (controller.signal.aborted) return;
        setAreas(results);
        const saved = items.find((location) => location.adm4 === window.localStorage.getItem("siaga-plus-weather-location"));
        setAdm4(saved?.adm4 ?? items[0].adm4);
        if (!results.length) throw new Error("Data prakiraan BMKG belum tersedia.");
        if (results.length < items.length) setError(`Data BMKG tersedia untuk ${results.length} dari ${items.length} kelurahan; ringkasan kecamatan hanya memakai kelurahan yang berhasil dimuat.`);
      } catch (reason) {
        if (!controller.signal.aborted) setError(reason instanceof Error ? reason.message : "Gagal memuat data BMKG.");
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }
    void load();
    return () => controller.abort();
  }, []);

  const selected = areas.find((area) => area.location.adm4 === adm4);
  const districts = useMemo(() => {
    const names = [...new Set(locations.map((location) => location.district))];
    return names.map((name) => {
      const samples = areas.filter((area) => area.location.district === name).map((area) => area.rows[0]).filter(Boolean);
      const temperatures = samples.map((row) => Number.parseFloat(row.temperature)).filter(Number.isFinite);
      const average = temperatures.length ? `${(temperatures.reduce((sum, value) => sum + value, 0) / temperatures.length).toFixed(1)}°C` : "—";
      const conditions = new Map<string, number>();
      for (const row of samples) conditions.set(row.condition, (conditions.get(row.condition) ?? 0) + 1);
      const mostCommon = [...conditions.entries()].sort((a, b) => b[1] - a[1])[0];
      return { name, average, condition: mostCommon ? `${mostCommon[0]} (${mostCommon[1]}/${samples.length})` : "Data tidak tersedia", samples: samples.length, expected: locations.filter((location) => location.district === name).length };
    });
  }, [locations, areas]);

  const now = new Intl.DateTimeFormat("id-ID", { timeZone: "Asia/Makassar", hour: "2-digit", minute: "2-digit", second: "2-digit" }).format(clock);
  const today = new Intl.DateTimeFormat("id-ID", { timeZone: "Asia/Makassar", weekday: "long", day: "numeric", month: "long", year: "numeric" }).format(clock);
  const showRainAlert = selected?.rows[0]?.condition.toLowerCase().includes("hujan");

  return <main className="siaga-admin-page">
    <div className="siaga-admin-page-heading"><div><p className="siaga-eyebrow">DASHBOARD OPERASIONAL</p><h1>Informasi Cuaca</h1><p>Pantau prakiraan dan peringatan dini cuaca dari BMKG.</p></div><div className="siaga-weather-heading-tools"><span className="siaga-source-badge">{loading ? "Memuat BMKG" : areas.length ? "Data BMKG" : "Data tidak tersedia"}</span><span className="siaga-wita-clock"><b>{now} WITA</b><small>{today}</small></span></div></div>
    {error ? <p className="siaga-weather-api-error" role="status">{error}</p> : null}
    {showRainAlert ? <section className="siaga-weather-alert"><span className="siaga-alert-icon">!</span><div><small>INFORMASI PRAKIRAAN BMKG</small><h2>Potensi hujan di {selected?.location.name}</h2><p>Prakiraan BMKG untuk kelurahan terpilih menunjukkan {selected?.rows[0].condition.toLowerCase()}.</p></div><b>BMKG</b></section> : null}
    <section className="siaga-panel siaga-admin-weather-panel"><div className="siaga-panel-heading siaga-admin-weather-panel-heading"><div><h2>Prakiraan Cuaca Balikpapan</h2><p>Prakiraan BMKG berdasarkan kelurahan terpilih</p></div><a href="/admin/riwayat-cuaca" className="siaga-text-link">Lihat Riwayat →</a></div>
      <div className="siaga-admin-weather-location-row"><WeatherLocationPicker id="admin-weather-location" locations={locations} value={adm4} disabled={!locations.length} onChange={(nextAdm4) => { setAdm4(nextAdm4); window.localStorage.setItem("siaga-plus-weather-location", nextAdm4); }} />{selected ? <div className="siaga-weather-selected-location"><small>WILAYAH TERPILIH</small><strong>{selected.location.name}</strong><span>{selected.location.district}</span></div> : null}</div>
      <div className="siaga-forecast-grid">{(selected?.rows ?? []).slice(0, 5).map((row, index) => { const condition = row.condition.toLowerCase(); const WeatherIcon = condition.includes("hujan") ? CloudRain : condition.includes("cerah") ? CloudSun : Cloud; return <article className="siaga-admin-weather-forecast-card" key={`${row.time}-${index}`}><small>{timeLabel(row.time)}</small><span className="siaga-weather-symbol"><WeatherIcon size={30} strokeWidth={1.8} aria-hidden="true" /></span><h3>{row.temperature}</h3><p>{row.condition}</p><div><span>Kelembapan</span><b>{row.humidity}</b></div><div><span>Angin</span><b>{row.wind}</b></div></article>; })}{loading && !selected ? <p>Memuat data prakiraan BMKG…</p> : null}{!loading && !selected ? <p>Data BMKG tidak tersedia untuk kelurahan ini.</p> : null}</div>
    </section>
    <section className="siaga-panel"><div className="siaga-panel-heading"><div><h2>Perbandingan Kecamatan</h2><p>Rata-rata suhu dan kondisi terbanyak dari kelurahan yang berhasil dimuat saat ini.</p></div></div><p className="siaga-district-method">Metode: suhu merupakan rata-rata aritmetika suhu prakiraan terdekat (baris pertama) seluruh kelurahan dalam kecamatan. Kondisi adalah deskripsi terbanyak; jumlah yang mendukung ditampilkan. Sampel kelurahan aktual tercantum pada setiap kartu.</p><div className="siaga-district-grid">{districts.map((district) => <article key={district.name}><span>{district.name}</span><b>{district.average}</b><small>{district.condition}</small><small>{district.samples}/{district.expected} kelurahan</small></article>)}</div></section>
  </main>;
}
