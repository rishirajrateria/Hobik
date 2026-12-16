import { slugify } from "./areas";

/**
 * "Appraisal service areas": the client's template (Dec 2026). Main coverage is the GTHA, Niagara
 * Region and Simcoe County; the rest of Southern Ontario is case by case.
 * `page` links a place to one of our own area pages when one exists.
 */
export type ServiceAreaRegion = { id: string; name: string; places: { name: string; page?: string }[]; note?: string };

export const serviceAreaRegions: ServiceAreaRegion[] = [
  {
    id: "toronto",
    name: "City of Toronto",
    places: [
      { name: "Toronto", page: "toronto" },
      { name: "East York", page: "east-york" },
      { name: "Etobicoke", page: "etobicoke" },
      { name: "North York", page: "north-york" },
      { name: "Scarborough", page: "scarborough" },
      { name: "York" },
    ],
  },
  { id: "peel", name: "Peel Region", places: [{ name: "Brampton", page: "brampton" }, { name: "Caledon" }, { name: "Mississauga", page: "mississauga" }] },
  {
    id: "york",
    name: "York Region",
    places: [
      { name: "Aurora", page: "aurora" },
      { name: "East Gwillimbury" },
      { name: "Georgina" },
      { name: "King" },
      { name: "Markham", page: "markham" },
      { name: "Newmarket", page: "newmarket" },
      { name: "Richmond Hill", page: "richmond-hill" },
      { name: "Vaughan", page: "vaughan" },
      { name: "Whitchurch-Stouffville" },
    ],
  },
  {
    id: "halton",
    name: "Halton Region",
    places: [{ name: "Burlington", page: "burlington" }, { name: "Halton Hills" }, { name: "Milton", page: "milton" }, { name: "Oakville", page: "oakville" }],
  },
  {
    id: "durham",
    name: "Durham Region",
    places: [
      { name: "Ajax", page: "ajax" },
      { name: "Brock" },
      { name: "Clarington" },
      { name: "Oshawa", page: "oshawa" },
      { name: "Pickering", page: "pickering" },
      { name: "Scugog" },
      { name: "Uxbridge" },
      { name: "Whitby", page: "whitby" },
    ],
  },
  {
    id: "hamilton",
    name: "City of Hamilton",
    places: [{ name: "Ancaster" }, { name: "Dundas" }, { name: "Flamborough" }, { name: "Glanbrook" }, { name: "Hamilton", page: "hamilton" }, { name: "Stoney Creek" }],
  },
  {
    id: "niagara",
    name: "Niagara Region",
    places: ["Fort Erie", "Grimsby", "Lincoln", "Niagara Falls", "Niagara-on-the-Lake", "Pelham", "Port Colborne", "St. Catharines", "Thorold", "Wainfleet", "Welland", "West Lincoln"].map((name) => ({ name })),
  },
  {
    id: "simcoe",
    name: "Simcoe County",
    places: ["Adjala-Tosorontio", "Barrie", "Bradford West Gwillimbury", "Clearview", "Collingwood", "Essa", "Innisfil", "Midland", "New Tecumseth", "Orillia", "Oro-Medonte", "Penetanguishene", "Ramara", "Severn", "Springwater", "Tay", "Tiny", "Wasaga Beach"].map((name) => ({ name })),
  },
  { id: "ottawa", name: "Ottawa", places: [{ name: "Ottawa" }] },
  { id: "lanark", name: "Lanark County", places: ["Perth", "Carleton Place", "Smiths Falls", "Mississippi Mills"].map((name) => ({ name })) },
  { id: "leeds-grenville", name: "Leeds & Grenville", places: ["Brockville", "Gananoque", "North Grenville", "Prescott"].map((name) => ({ name })) },
  { id: "stormont-dundas-glengarry", name: "Stormont, Dundas & Glengarry", places: ["Cornwall", "South Dundas", "North Dundas", "North Glengarry"].map((name) => ({ name })) },
  { id: "prescott-russell", name: "Prescott & Russell", places: ["Hawkesbury", "Clarence-Rockland", "Russell", "Alfred and Plantagenet"].map((name) => ({ name })) },
];

/** Every place has its own page. Names that differ from their slug are listed here. */
const SLUG_OVERRIDES: Record<string, string> = { York: "york-toronto" };
for (const r of serviceAreaRegions) for (const p of r.places) p.page = SLUG_OVERRIDES[p.name] ?? slugify(p.name);

export const serviceAreaSubtitle = "Greater Toronto and Hamilton Area, Niagara Region, Simcoe County and Eastern Ontario";
export const getServiceAreaRegion = (id: string) => serviceAreaRegions.find((r) => r.id === id);
