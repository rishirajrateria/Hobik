/**
 * Lender and AMC coverage, exactly as supplied by the client (Value-Trust-Lender-and-AMC-Coverage.pdf).
 * Shown as a scrolling band on the home page and as a searchable directory on /clients.
 */
export type Lender = { name: string; /** Reached through an AMC (shown as "through AMCs"). */ via?: string; /** Website domain, used to fetch the small logo shown on each tile. */ domain?: string; logo?: string; /** Link to the lender\u2019s page, when we have one. */ href?: string };

export const amcs: Lender[] = [
  { name: "FCT" },
  { name: "FNF Canada", href: "https://www.fnf.ca/products/appraisal-plus" },
  { name: "Nationwide Appraisal Services (NAS)" },
  { name: "Real Property Solutions (RPS)" },
  { name: "Solidifi" },
  { name: "Value Connect" },
  { name: "Worthit" },
];

export const lenders: Lender[] = [
  "Alterna Savings Credit Union",
  "Business Development Bank of Canada (BDC)",
  "Bloom Finance",
  "BMO",
  "Calvert Home Mortgage",
  "Canadian Mortgages Inc. (CMI)",
  "Cherokee Financial Inc.",
  "Desjardins",
  "D&R Enterprises",
  "Equity Credit Union",
  "First National LP",
  "First National Excalibur",
  "FirstOntario Credit Union",
  "Ginkgo MIC",
  "Glasslake Funding",
  "Haventree Bank",
  "Hosper Mortgage",
  "iVest Equity MIC",
  "Lendfinity",
  "Magnetic Group Inc.",
  "Manulife Bank",
  "McCaffrey Holdings Inc.",
  "MCF Investments",
  "National Bank of Canada (NBC)",
  "Nesto Mortgages",
  "Olympia Trust",
  "Parama Credit Union",
  "Royal Bank of Canada (RBC)",
  "Sagen",
  "Solidity Group",
  "Strive (Prime)",
  "TD",
  "TD Private Banking",
  "Union Link",
  "Westboro Mortgage Investment LP",
  "Windsor Family Credit Union",
].map((name) => ({ name }));

export const throughAmcs: Lender[] = [
  "Cambridge MIC",
  "Highclere",
  "National Bank Optimum",
  "Tandia",
  "Wealth One",
  "Quest Bank / Community Trust",
  "Neighbourhood Holdings",
].map((name) => ({ name, via: "Value Connect" }));

/** Lenders and lending programs, with the lenders reached through AMCs merged in (A to Z). */
export const allLenders: Lender[] = [...lenders, ...throughAmcs.map((l) => ({ ...l, via: "AMCs" }))].sort((a, b) => a.name.localeCompare(b.name, "en", { sensitivity: "base" }));

import logos from "./lender-logos.json";

/** Small logo for a lender or AMC, when we have one. */
export const logoFor = (name: string): string | undefined => (logos as Record<string, string>)[name];

export const lenderNote = "Please contact us to confirm eligibility, geographic coverage and ordering requirements for your specific lender and assignment.";

/** Up to two initials for a tile ("Royal Bank of Canada (RBC)" -> "RB"; short names stay whole: "TD", "BMO"). */
export function initials(name: string) {
  const clean = name.replace(/\(.*?\)/g, "").trim();
  if (/^[A-Z&]{2,4}$/.test(clean)) return clean.replace("&", "");
  const words = clean.split(/[\s/]+/).filter((w) => !/^(of|and|the|&)$/i.test(w));
  return words.slice(0, 2).map((w) => w[0]).join("").toUpperCase();
}
