"use client";

import { useEffect, useMemo, useState } from "react";
import { Cloud, CloudRain, CloudSun, Droplets, MapPin, Sun, TriangleAlert, Wind } from "lucide-react";
import type { ForecastItem } from "@/components/weather-forecast-section";
import WeatherLocationPicker, { type WeatherLocation } from "@/components/weather-location-picker";

type WeatherRow = Record<string, unknown>;
type WeatherState = { temperature: string; condition: string; humidity: string; wind: string; direction: string; forecast: ForecastItem[] };
const SELECTED_LOCATION_KEY = "siaga-plus-weather-location";

function getRows(payload: unknown): WeatherRow[] {
  if (!payload || typeof payload !== "object") return [];
  const data = (payload as { data?: unknown }).data;
  const area = Array.isArray(data) ? data.find((item) => item && typeof item === "object") : null;
  const groups = area && typeof area === "object" ? (area as { cuaca?: unknown }).cuaca : null;
  return Array.isArray(groups) ? groups.flatMap((group) => Array.isArray(group) ? group : [group]).filter((row): row is WeatherRow => !!row && typeof row === "object") : [];
}

function stringValue(value: unknown): string | null {
  return typeof value === "string" || typeof value === "number" ? String(value) : null;
}

function iconFor(condition: string): ForecastItem["icon"] {
  const text = condition.toLowerCase();
  if (text.includes("hujan")) return "rain";
  if (text.includes("cerah")) return "sun";
  return "cloud";
}

function timeLabel(value: unknown) {
  if (typeof value !== "string") return "—";
  const match = value.match(/[T ](\d{2}:\d{2})/);
  return match?.[1] ?? value;
}

export default function WeatherDashboardClient() {
  const [locations, setLocations] = useState<WeatherLocation[]>([]);
  const [adm4, setAdm4] = useState("");
  const [weather, setWeather] = useState<WeatherState | null>(null);
  const [loadingLocations, setLoadingLocations] = useState(true);
  const [loadingWeather, setLoadingWeather] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [clock, setClock] = useState(() => new Date());

  useEffect(() => {
    const timer = window.setInterval(() => setClock(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/locations", { signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error("Gagal memuat daftar kelurahan.");
        const result: unknown = await response.json();
        if (!Array.isArray(result)) throw new Error("Format daftar kelurahan tidak dikenali.");
        const items = result.filter((item): item is WeatherLocation => !!item && typeof item.name === "string" && typeof item.adm4 === "string" && typeof item.district === "string");
        if (!items.length) throw new Error("Daftar kelurahan kosong.");
        setLocations(items);
        const saved = window.localStorage.getItem(SELECTED_LOCATION_KEY);
        setAdm4(items.some((item) => item.adm4 === saved) ? saved! : items[0].adm4);
      })
      .catch((reason: unknown) => {
        if (!controller.signal.aborted) { setError(reason instanceof Error ? reason.message : "Gagal memuat daftar kelurahan."); setLoadingWeather(false); }
      })
      .finally(() => { if (!controller.signal.aborted) setLoadingLocations(false); });
    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (!adm4) return;
    window.localStorage.setItem(SELECTED_LOCATION_KEY, adm4);
    const controller = new AbortController();
    fetch(`/api/weather?adm4=${encodeURIComponent(adm4)}`, { signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error("Gagal mengambil prakiraan BMKG.");
        const payload: unknown = await response.json();
        const rows = getRows(payload);
        if (!rows.length) throw new Error("Prakiraan BMKG belum tersedia.");
        const current = rows[0];
        const condition = stringValue(current.weather_desc) ?? stringValue(current.weather_desc_en) ?? "Kondisi tidak tersedia";
        setWeather({
          temperature: stringValue(current.t) ? `${current.t}°C` : "—",
          condition,
          humidity: stringValue(current.hu) ? `${current.hu}%` : "—",
          wind: stringValue(current.ws) ? `${current.ws} km/jam` : "—",
          direction: stringValue(current.wd) ?? "",
          forecast: rows.slice(0, 8).map((row) => {
            const label = stringValue(row.weather_desc) ?? stringValue(row.weather_desc_en) ?? "Cuaca";
            return { time: timeLabel(row.local_datetime ?? row.datetime), temperature: stringValue(row.t) ? `${row.t}°C` : "—", label, icon: iconFor(label) };
          }),
        });
      })
      .catch((reason: unknown) => { if (!controller.signal.aborted) { setWeather(null); setError(reason instanceof Error ? reason.message : "Gagal mengambil prakiraan BMKG."); } })
      .finally(() => { if (!controller.signal.aborted) setLoadingWeather(false); });
    return () => controller.abort();
  }, [adm4]);

  const selected = useMemo(() => locations.find((location) => location.adm4 === adm4), [locations, adm4]);
  const time = new Intl.DateTimeFormat("id-ID", { timeZone: "Asia/Makassar", hour: "2-digit", minute: "2-digit", second: "2-digit" }).format(clock);
  const date = new Intl.DateTimeFormat("id-ID", { timeZone: "Asia/Makassar", weekday: "long", day: "numeric", month: "long", year: "numeric" }).format(clock);
  const condition = weather?.condition ?? "Data cuaca tidak tersedia";
  const MainWeatherIcon = condition.toLowerCase().includes("hujan") ? CloudRain : condition.toLowerCase().includes("cerah") ? CloudSun : Cloud;

  return (
    <div className="siaga-dashboard-weather-column">
      <section className={`siaga-dashboard-weather-card${loadingWeather ? " is-loading" : ""}`}>
        <div className="siaga-dashboard-weather-topline">
          <span className="siaga-dashboard-weather-source">Prakiraan Cuaca BMKG</span>
        <div className="siaga-dashboard-wita"><strong>{time} WITA</strong><small>{date}</small></div>
          <MainWeatherIcon size={42} strokeWidth={1.5} aria-hidden="true" />
        </div>
        <WeatherLocationPicker id="citizen-weather-location" locations={locations} value={adm4} disabled={loadingLocations} dark onChange={(nextAdm4) => { setLoadingWeather(true); setError(null); setAdm4(nextAdm4); }} />
        <div className="siaga-dashboard-weather-current">
          <div>
            <p className="siaga-dashboard-weather-label">Cuaca saat ini</p>
            <div className="siaga-dashboard-temperature-row"><strong>{loadingWeather ? "—°C" : weather?.temperature ?? "—"}</strong><span className="siaga-dashboard-weather-separator" aria-hidden="true">·</span><span>{loadingWeather ? "Memuat cuaca" : condition}</span></div>
            <p className="siaga-dashboard-weather-location"><MapPin size={14} aria-hidden="true" />{selected ? `${selected.name}, ${selected.district}` : "Balikpapan"} · Sumber resmi BMKG</p>
          </div>
        </div>
        {error ? <p className="siaga-dashboard-weather-error" role="alert">{error}</p> : null}
        <div className="siaga-dashboard-weather-metrics">
          {[{ label: "Kelembapan", value: weather?.humidity ?? "—", Icon: Droplets }, { label: "Angin", value: weather?.wind ?? "—", Icon: Wind }, { label: "Arah angin", value: weather?.direction || "—", Icon: Wind }].map(({ label, value, Icon }) => <div key={label}><span className="siaga-dashboard-metric-label"><Icon size={14} aria-hidden="true" />{label}</span><strong>{loadingWeather ? "—" : value}</strong></div>)}
        </div>
        <div className="siaga-dashboard-forecast"><p>Prakiraan cuaca per jam</p><div>{(weather?.forecast ?? []).slice(0, 3).map((item, index) => { const ForecastGlyph = item.icon === "rain" ? CloudRain : item.icon === "sun" ? Sun : Cloud; return <article key={`${item.time}-${index}`}><span>{item.time}</span><ForecastGlyph size={15} aria-hidden="true" /><strong>{item.temperature}</strong><small>{item.label}</small></article>; })}{!loadingWeather && !weather ? <small>Prakiraan per jam akan tampil setelah data tersedia.</small> : null}</div></div>
      </section>
      {weather?.condition.toLowerCase().includes("hujan") ? <aside className="siaga-dashboard-alert is-warning" role="region" aria-label="Informasi prakiraan cuaca BMKG"><TriangleAlert size={20} aria-hidden="true" /><div><div className="siaga-dashboard-alert-meta"><strong>Informasi Prakiraan</strong><span>BMKG</span></div><p>Potensi hujan</p><small>Prakiraan BMKG menunjukkan {weather.condition.toLowerCase()} di {selected?.name}.</small></div></aside> : null}
    </div>
  );
}
