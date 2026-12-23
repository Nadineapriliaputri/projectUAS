"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { Check, ChevronDown, MapPin } from "lucide-react";

export type WeatherLocation = { name: string; adm4: string; district: string };

type Props = {
  id: string;
  locations: WeatherLocation[];
  value: string;
  onChange: (adm4: string) => void;
  disabled?: boolean;
  dark?: boolean;
};

export default function WeatherLocationPicker({ id, locations, value, onChange, disabled = false, dark = false }: Props) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const selected = locations.find((location) => location.adm4 === value);
  const groups = locations.reduce<Record<string, WeatherLocation[]>>((result, location) => {
    (result[location.district] ??= []).push(location);
    return result;
  }, {});

  useEffect(() => {
    function closeOutside(event: PointerEvent) {
      if (event.target instanceof Node && !root.current?.contains(event.target)) setOpen(false);
    }
    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, []);

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (event.key === "Escape") setOpen(false);
    if (event.key === "ArrowDown" || event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      setOpen(true);
    }
  }

  return <div ref={root} className={`siaga-location-picker${dark ? " is-dark" : ""}${open ? " is-open" : ""}`}>
    <button id={id} type="button" className="siaga-location-picker-trigger" aria-haspopup="dialog" aria-expanded={open} aria-controls={`${id}-options`} disabled={disabled || !locations.length} onClick={() => setOpen((current) => !current)} onKeyDown={handleKeyDown}>
      <span className="siaga-location-picker-copy"><MapPin size={16} aria-hidden="true" /><span><small>Kelurahan</small><strong>{selected?.name ?? (disabled ? "Memuat kelurahan…" : "Pilih kelurahan")}</strong></span></span>
      <ChevronDown size={17} aria-hidden="true" className="siaga-location-picker-chevron" />
    </button>
    {open ? <div id={`${id}-options`} className="siaga-location-picker-menu" role="dialog" aria-label="Pilih kelurahan">
      {Object.entries(groups).map(([district, items]) => <div className="siaga-location-picker-group" key={district}>
        <p>{district}</p>
        {items.map((location) => <button id={`${id}-option-${location.adm4.replaceAll(".", "-")}`} type="button" aria-pressed={location.adm4 === value} className="siaga-location-picker-option" key={location.adm4} onClick={() => { onChange(location.adm4); setOpen(false); }}><span>{location.name}</span>{location.adm4 === value ? <Check size={16} aria-hidden="true" /> : null}</button>)}
      </div>)}
    </div> : null}
  </div>;
}
