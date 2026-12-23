"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUpRight, Cloud, CloudRain, CloudSun, Droplets, MapPin, Wind } from "lucide-react";

type Location = { name: string; adm4: string; district: string };
type WeatherSummary = { location: Location; temperature: string; condition: string; humidity: string; wind: string };

export default function AdminDashboardWeatherSummary() {
  const [summary, setSummary] = useState<WeatherSummary | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      try {
        const locationsResponse = await fetch("/api/locations", { signal: controller.signal });
        if (!locationsResponse.ok) throw new Error("locations");
        const locationsPayload: unknown = await locationsResponse.json();
        if (!Array.isArray(locationsPayload)) throw new Error("locations");
        const locations = locationsPayload.filter((item): item is Location => !!item && typeof item.name === "string" && typeof item.adm4 === "string" && typeof item.district === "string");
        if (!locations.length) throw new Error("locations");
        const savedCode = window.localStorage.getItem("siaga-plus-weather-location");
        const location = locations.find((item) => item.adm4 === savedCode) ?? locations[0];
        const weatherResponse = await fetch(`/api/weather?adm4=${encodeURIComponent(location.adm4)}`, { signal: controller.signal });
        if (!weatherResponse.ok) throw new Error("weather");
        const payload: unknown = await weatherResponse.json();
        const data = payload && typeof payload === "object" ? (payload as { data?: unknown }).data : null;
        const area = Array.isArray(data) ? data.find((item) => !!item && typeof item === "object") as { cuaca?: unknown } | undefined : undefined;
        const groups = area?.cuaca;
        const rows = Array.isArray(groups) ? groups.flatMap((group) => Array.isArray(group) ? group : [group]) : [];
        const row = rows.find((item) => !!item && typeof item === "object") as Record<string, unknown> | undefined;
        if (!row) throw new Error("weather");
        const value = (item: unknown, suffix = "") => typeof item === "string" || typeof item === "number" ? `${item}${suffix}` : "—";
        setSummary({ location, temperature: value(row.t, "°C"), condition: typeof row.weather_desc === "string" ? row.weather_desc : typeof row.weather_desc_en === "string" ? row.weather_desc_en : "Kondisi tidak tersedia", humidity: value(row.hu, "%"), wind: value(row.ws, " km/jam") });
      } catch {
        if (!controller.signal.aborted) setError(true);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }
    void load();
    return () => controller.abort();
  }, []);

  const condition = summary?.condition.toLowerCase() ?? "";
  const WeatherIcon = condition.includes("hujan") ? CloudRain : condition.includes("cerah") ? CloudSun : Cloud;
  return <section className="siaga-admin-monitor-card siaga-admin-weather-summary"><div className="siaga-admin-monitor-heading"><div><p className="siaga-eyebrow">PEMANTAUAN BMKG</p><h2>Cuaca kelurahan</h2></div><span><WeatherIcon size={20} aria-hidden="true" /></span></div>
    {summary ? <><p className="siaga-admin-monitor-location"><MapPin size={14} aria-hidden="true" />{summary.location.name}, {summary.location.district}</p><strong className="siaga-admin-monitor-temperature">{summary.temperature}</strong><p className="siaga-admin-monitor-condition">{summary.condition}</p><div className="siaga-admin-monitor-metrics"><span><Droplets size={14} aria-hidden="true" />{summary.humidity}</span><span><Wind size={14} aria-hidden="true" />{summary.wind}</span></div></> : <p className="siaga-admin-monitor-empty">{loading ? "Mengambil prakiraan BMKG…" : error ? "Data BMKG belum tersedia." : "Tidak ada data cuaca."}</p>}
    <Link href="/admin/informasi-cuaca">Buka pemantauan cuaca <ArrowUpRight size={15} aria-hidden="true" /></Link>
  </section>;
}
