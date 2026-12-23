"use client";

import { useEffect, useState } from "react";

type Forecast = { time: string; condition: string; temperature: string; humidity: string; wind: string; rain: string };
const demo: Forecast[] = [
  { time: "08.00 WITA", condition: "Cerah Berawan", temperature: "29°C", humidity: "78%", wind: "12 km/jam", rain: "0 mm/jam" },
  { time: "11.00 WITA", condition: "Berawan", temperature: "31°C", humidity: "72%", wind: "14 km/jam", rain: "0 mm/jam" },
  { time: "14.00 WITA", condition: "Hujan Ringan", temperature: "28°C", humidity: "84%", wind: "18 km/jam", rain: "2 mm/jam" },
  { time: "17.00 WITA", condition: "Hujan Sedang", temperature: "26°C", humidity: "89%", wind: "21 km/jam", rain: "8 mm/jam" },
];

function forecastsFrom(payload: unknown): Forecast[] {
  if (!payload || typeof payload !== "object") return [];
  const root = payload as { data?: unknown };
  const data = Array.isArray(root.data) ? root.data[0] : root.data;
  if (!data || typeof data !== "object") return [];
  const groups = (data as { cuaca?: unknown }).cuaca;
  if (!Array.isArray(groups)) return [];
  const rows = groups.flatMap((group) => Array.isArray(group) ? group : [group]).filter((row): row is Record<string, unknown> => !!row && typeof row === "object");
  return rows.slice(0, 12).map((row, index) => ({
    time: String(row.local_datetime ?? row.datetime ?? `${8 + index * 3}.00 WITA`),
    condition: String(row.weather_desc ?? row.weather_desc_en ?? "Informasi cuaca tersedia"),
    temperature: `${row.t ?? "—"}°C`, humidity: `${row.hu ?? "—"}%`,
    wind: `${row.ws ?? "—"} km/jam`, rain: `${row.tp ?? 0} mm/jam`,
  }));
}

export default function AdminWeather({ history = false }: { history?: boolean }) {
  const [rows, setRows] = useState<Forecast[]>(demo);
  const [source, setSource] = useState("Data simulasi");
  const [range, setRange] = useState("7 Hari");
  useEffect(() => {
    let active = true;
    fetch("/api/weather", { cache: "no-store" }).then((response) => response.json()).then((payload: unknown) => {
      const actual = forecastsFrom(payload);
      if (active && actual.length) { setRows(actual); setSource("Data BMKG"); }
    }).catch(() => undefined);
    return () => { active = false; };
  }, []);

  if (history) return <main className="siaga-admin-page">
    <div className="siaga-admin-page-heading"><div><p className="siaga-eyebrow">PEMANTAUAN CUACA</p><h1>Riwayat Cuaca</h1><p>Ringkasan kondisi cuaca dan pengamatan wilayah Balikpapan.</p></div><span className="siaga-source-badge">{source}</span></div>
    <section className="siaga-panel"><div className="siaga-history-toolbar"><div><h2>Grafik Riwayat Cuaca</h2><p>Data pengamatan untuk wilayah Balikpapan</p></div><div className="siaga-filter-tabs">{["7 Hari", "30 Hari", "Rentang Khusus"].map((item) => <button key={item} onClick={() => setRange(item)} className={range === item ? "selected" : ""}>{item}</button>)}</div></div><div className="siaga-chart"><div className="siaga-chart-grid"><span>40</span><span>30</span><span>20</span><span>10</span><span>0</span></div><div className="siaga-chart-bars">{rows.slice(0,7).map((row,index)=><div key={`${row.time}-${index}`}><span style={{height:`${42+(index*17)%50}%`}}/><small>{row.time.slice(0,5)}</small></div>)}</div></div><div className="siaga-weather-legend"><span>Curah Hujan (mm)</span><span>Suhu Udara (°C)</span><span>Kelembapan (%)</span></div></section>
    <section className="siaga-panel"><div className="siaga-panel-heading"><div><h2>Daftar Riwayat Cuaca</h2><p>Prakiraan dan pengamatan terakhir</p></div><button className="siaga-button-secondary">Unduh Data</button></div><div className="siaga-table-wrap"><table className="siaga-table"><thead><tr><th>Tanggal &amp; Waktu</th><th>Kondisi Cuaca</th><th>Suhu Udara</th><th>Kelembapan</th><th>Kecepatan Angin</th><th>Wilayah</th></tr></thead><tbody>{rows.map((row,index)=><tr key={`${row.time}-${index}`}><td>{row.time}</td><td>{row.condition}</td><td>{row.temperature}</td><td>{row.humidity}</td><td>{row.wind}</td><td>Balikpapan</td></tr>)}</tbody></table></div></section>
  </main>;

  return <main className="siaga-admin-page">
    <div className="siaga-admin-page-heading"><div><p className="siaga-eyebrow">DASHBOARD OPERASIONAL</p><h1>Informasi Cuaca</h1><p>Pantau prakiraan dan peringatan dini cuaca dari BMKG.</p></div><span className="siaga-source-badge">{source}</span></div>
    <section className="siaga-weather-alert"><span className="siaga-alert-icon">!</span><div><small>PERINGATAN DINI CUACA BMKG</small><h2>Waspada hujan disertai angin kencang</h2><p>Warga diimbau berhati-hati saat beraktivitas di luar ruangan dan memantau pembaruan cuaca.</p></div><b>WASPADA</b></section>
    <section className="siaga-panel"><div className="siaga-panel-heading"><div><h2>Prakiraan Cuaca Balikpapan</h2><p>Informasi terbaru · {source}</p></div><a href="/admin/riwayat-cuaca" className="siaga-text-link">Lihat Riwayat →</a></div><div className="siaga-forecast-grid">{rows.slice(0,5).map((row,index)=><article key={`${row.time}-${index}`}><small>{row.time}</small><span className="siaga-weather-symbol">{row.condition.toLowerCase().includes("hujan") ? "☂" : "☁"}</span><h3>{row.temperature}</h3><p>{row.condition}</p><div><span>Kelembapan</span><b>{row.humidity}</b></div><div><span>Angin</span><b>{row.wind}</b></div></article>)}</div></section>
    <section className="siaga-panel"><div className="siaga-panel-heading"><div><h2>Perbandingan Kecamatan</h2><p>Ringkasan simulasi pengamatan cuaca di Balikpapan</p></div></div><div className="siaga-district-grid">{["Balikpapan Kota","Balikpapan Selatan","Balikpapan Utara","Balikpapan Timur","Balikpapan Barat"].map((name,index)=><article key={name}><span>{name}</span><b>{[29,28,30,27,29][index]}°C</b><small>{index===3?"Hujan Ringan":"Berawan"}</small></article>)}</div></section>
  </main>;
}
