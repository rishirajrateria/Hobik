import map from "./coverage-map.json";
import { getServiceAreaRegion } from "./serviceAreas";

/**
 * Clickable coverage map data. Shapes were traced from the client's Southern Ontario county map
 * (public/brand/southern-ontario.png). Main coverage = the GTHA; everything else is case by case.
 */
export type CoverageRegion = {
  id: string;
  name: string;
  main: boolean;
  d: string;
  lx: number;
  ly: number;
  r: number;
  /** Label lines, for names too long for one line. */
  label: string[];
  /** Places in the region, linked to our own page when we have one. */
  cities: { slug?: string; name: string }[];
};

export const MAIN_IDS = ["toronto", "peel", "york", "halton", "durham", "hamilton", "niagara", "simcoe", "ottawa", "lanark", "leeds-grenville", "stormont-dundas-glengarry", "prescott-russell"] as const;
/** Regions inside the close-up box. */
export const GTHA_IDS: readonly string[] = ["toronto", "peel", "york", "halton", "durham", "hamilton", "niagara", "simcoe"];

const LABELS: Record<string, string[]> = {
  "stormont-dundas-glengarry": ["Stormont,", "Dundas &", "Glengarry"],
  "prescott-russell": ["Prescott", "& Russell"],
  "leeds-grenville": ["Leeds &", "Grenville"],
  "lennox-addington": ["Lennox &", "Addington"],
  "kawartha-lakes": ["Kawartha", "Lakes"],
  "prince-edward": ["Prince", "Edward"],
  "chatham-kent": ["Chatham-", "Kent"],
  essex: ["Windsor-", "Essex"],
};

const REGION_OF_AREA: Record<string, string> = { Toronto: "toronto", Peel: "peel", York: "york", Halton: "halton", Durham: "durham", Hamilton: "hamilton", Niagara: "niagara", Simcoe: "simcoe", Ottawa: "ottawa", Lanark: "lanark", "Leeds & Grenville": "leeds-grenville", "Stormont, Dundas & Glengarry": "stormont-dundas-glengarry", "Prescott & Russell": "prescott-russell" };

/** Hand-placed label anchors where the widest point of the shape is not the best spot. */
const ANCHOR: Record<string, [number, number]> = {
  "stormont-dundas-glengarry": [672, 58],
  "prescott-russell": [650, 27],
  "lennox-addington": [524, 172],
};

export const regions: CoverageRegion[] = map.regions.map((r) => ({
  id: r.id,
  name: r.name,
  main: (MAIN_IDS as readonly string[]).includes(r.id),
  d: r.d,
  lx: ANCHOR[r.id]?.[0] ?? r.lx,
  ly: ANCHOR[r.id]?.[1] ?? r.ly,
  r: r.r,
  label: LABELS[r.id] ?? [r.name],
  cities: (getServiceAreaRegion(r.id)?.places ?? []).map((p) => ({ slug: p.page, name: p.name })),
}));

export const lakePath: string = map.lake;
export const viewBox: [number, number, number, number] = [-12, -8, 750, 497];
/** Close-up of the main coverage area (GTHA, Niagara, Simcoe), same aspect ratio as the full map. */
export const GTHA_BOX: [number, number, number, number] = [124, 104.5, 397.6, 263.5];

export const regionOfArea = (region: string) => REGION_OF_AREA[region];
