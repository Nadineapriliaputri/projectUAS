export const DISASTER_TYPES = ["Banjir", "Kebakaran", "Longsor"] as const;

export type DisasterType = (typeof DISASTER_TYPES)[number];
export type DisasterTone = "flood" | "fire" | "landslide";

const categoryAliases: Record<string, DisasterType> = {
  banjir: "Banjir",
  "banjir bandang": "Banjir",
  genangan: "Banjir",
  "genangan air": "Banjir",
  "jalan tergenang": "Banjir",
  "drainase tersumbat": "Banjir",
  kebakaran: "Kebakaran",
  korsleting: "Kebakaran",
  longsor: "Longsor",
  "tanah longsor": "Longsor",
  "pohon tumbang": "Longsor",
  "angin kencang": "Banjir",
};

export function canonicalizeDisasterType(value: string): {
  type: DisasterType;
  legacyType?: string;
} {
  const normalized = value.trim().toLocaleLowerCase("id-ID").replace(/\s+/g, " ");
  const type = categoryAliases[normalized] ?? "Banjir";
  return {
    type,
    ...(normalized !== type.toLocaleLowerCase("id-ID") && value.trim()
      ? { legacyType: value.trim() }
      : {}),
  };
}

export function getDisasterTone(type: DisasterType): DisasterTone {
  if (type === "Kebakaran") return "fire";
  if (type === "Longsor") return "landslide";
  return "flood";
}
