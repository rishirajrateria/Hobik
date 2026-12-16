import credits from "./photo-credits.json";

/**
 * Photos for articles that have no cover image of their own. Free-licence photos from Wikimedia Commons
 * (credits in photo-credits.json). Picked by topic tag, then spread across a few images by slug so
 * neighbouring cards do not all look the same.
 */
const IMG = (k: string) => `/articles/${k}.jpg`;

const RULES: { tags: string[]; images: string[] }[] = [
  { tags: ["Litigation", "Divorce"], images: ["court", "documents"] },
  { tags: ["Condos"], images: ["condo", "waterclub", "skyline"] },
  { tags: ["Energy"], images: ["solar"] },
  { tags: ["Renovations"], images: ["kitchen", "living", "construction"] },
  { tags: ["Older Homes", "Stigmatized Property"], images: ["shaw", "edwardian", "sumach", "wellesley"] },
  { tags: ["Secondary Suites", "Land"], images: ["construction", "cohl", "queensway", "sumach"] },
  { tags: ["CRA", "Tax", "Property Tax", "MPAC", "Insurance", "Pricing"], images: ["documents", "cohl", "living", "queensway", "kitchen"] },
  { tags: ["Estates"], images: ["documents", "shaw", "living", "sumach", "cohl"] },
  { tags: ["Seniors"], images: ["living", "cohl", "kitchen"] },
  { tags: ["Mortgage", "Buying", "Selling", "Investors"], images: ["skyline", "shaw", "condo", "cohl", "sunset", "queensway", "waterclub"] },
  { tags: ["Toronto"], images: ["skyline", "wellesley", "shaw", "condo", "sunset", "sumach", "waterclub"] },
];
const DEFAULT = ["shaw", "cohl", "skyline", "living", "wellesley", "documents", "condo", "kitchen", "sunset", "sumach", "queensway", "waterclub"];

function hash(s: string) {
  let h = 5381;
  for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0;
  return h;
}

/** Articles with their own, topic-specific photo (never shared with another article). */
const PINNED: Record<string, string> = {
  "desktop-drive-by-full-appraisal-difference": "inspection",
  "aaci-vs-cra-appraiser-designations": "osgoode",
  "estate-administration-tax-real-estate-ontario": "heritagehome",
  "toronto-multiplex-fourplex-appraisal": "rowhouses",
};

export function articleImage(slug: string, tags: string[] = []): string {
  if (PINNED[slug]) return IMG(PINNED[slug]);
  const rule = RULES.find((r) => r.tags.some((t) => tags.includes(t)));
  const list = rule?.images ?? DEFAULT;
  return IMG(list[hash(slug) % list.length]);
}

export const hasCredit = (src: string) => src in (credits as Record<string, unknown>);
