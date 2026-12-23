import { DISASTER_TYPES, getDisasterTone } from "@/lib/disaster-categories";

const colorByTone = { flood: "bg-sky-700", fire: "bg-red-600", landslide: "bg-amber-700" };

export default function MapLegend() {
  return (
    <div className="flex flex-wrap items-center gap-3 text-sm text-slate-600">
      {DISASTER_TYPES.map((type) => (
        <div key={type} className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-2 shadow-sm">
          <span className={`h-2.5 w-2.5 rounded-full ${colorByTone[getDisasterTone(type)]}`} />
          <span>{type}</span>
        </div>
      ))}
    </div>
  );
}
