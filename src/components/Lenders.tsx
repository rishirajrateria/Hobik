"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { allLenders, amcs, initials, lenderNote, logoFor, type Lender } from "@/lib/lenders";
import { CallLink } from "./Tracked";
import { site, telHref } from "@/lib/site";

/** A lender or AMC as a tile: its small logo (or soft initials), the name, and "through AMCs" where it applies. */
export function LenderTile({ l, compact = false }: { l: Lender; compact?: boolean }) {
  const logo = logoFor(l.name);
  const Tag = l.href ? "a" : "div";
  const tagProps = l.href ? { href: l.href, target: "_blank", rel: "noopener noreferrer" } : {};
  return (
    <Tag {...tagProps} className={`flex items-center gap-3 ${compact ? "rounded-2xl border border-white/90 bg-white/90 px-3.5 py-3 shadow-[0_10px_24px_-16px_rgba(22,22,22,0.35)]" : "lg px-4 py-3.5"}`}>
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-ink-950/[0.08] bg-white">
        {logo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={logo} alt="" width={28} height={28} loading="lazy" className="h-7 w-7 object-contain" />
        ) : (
          <span className="text-[12px] font-bold tracking-wide text-ink-700">{initials(l.name)}</span>
        )}
      </span>
      <span className="min-w-0">
        <span className={`block leading-snug font-semibold text-ink-950 ${compact ? "text-[14px]" : "text-[15px]"}`}>{l.name}</span>
        {l.via && <span className="mt-0.5 block text-[12px] text-accent-600">through {l.via}</span>}
      </span>
    </Tag>
  );
}

/** Home page: two slowly scrolling rows (lenders / AMCs). Pauses on hover. */
export function LenderMarquee() {
  const half = Math.ceil(allLenders.length / 2);
  const rows: Lender[][] = [allLenders.slice(0, half), [...amcs, ...allLenders.slice(half)]];
  return (
    <div>
      <div className="space-y-3">
        {rows.map((items, r) => (
          <div key={r} className="hv-marquee" aria-hidden="true">
            <div className={`hv-marquee-track ${r ? "is-reverse" : ""}`}>
              {[...items, ...items].map((l, i) => (
                <div key={`${l.name}-${i}`} className="shrink-0"><LenderTile l={l} compact /></div>
              ))}
            </div>
          </div>
        ))}
      </div>
      {/* Screen readers and search engines get the plain list. */}
      <ul className="sr-only">{[...amcs, ...allLenders].map((l) => <li key={l.name}>{l.name}{l.via ? `, through ${l.via}` : ""}</li>)}</ul>
      <div className="mt-8"><Link href="/clients" className="btn-primary">See the full list</Link></div>
    </div>
  );
}

const TABS = [
  { key: "all", label: "All" },
  { key: "amc", label: "AMCs" },
  { key: "lender", label: "Lenders" },
] as const;

/** Clients page: search + filter over the full list. */
export function LenderDirectory() {
  const [q, setQ] = useState("");
  const [tab, setTab] = useState<(typeof TABS)[number]["key"]>("all");
  const groups = useMemo(() => {
    const term = q.trim().toLowerCase();
    const f = (list: Lender[]) => (term ? list.filter((l) => l.name.toLowerCase().includes(term)) : list);
    return [
      { key: "amc", title: "Appraisal Management Companies (AMCs)", items: f(amcs) },
      { key: "lender", title: "Lenders", items: f(allLenders) },
    ].filter((g) => tab === "all" || g.key === tab);
  }, [q, tab]);
  const total = groups.reduce((n, g) => n + g.items.length, 0);

  return (
    <div>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative w-full max-w-md">
          <label htmlFor="lender-search" className="sr-only">Search lenders and AMCs</label>
          <input id="lender-search" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search your lender or AMC…" className="input !pr-4 !pl-11" autoComplete="off" />
          <svg viewBox="0 0 24 24" className="pointer-events-none absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-ink-700" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
        </div>
        <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Filter by type">
          {TABS.map((t) => (
            <button key={t.key} type="button" role="tab" aria-selected={tab === t.key} onClick={() => setTab(t.key)} className={`rounded-full px-4 py-2.5 text-[14px] font-semibold transition-colors ${tab === t.key ? "bg-ink-950 text-paper" : "border border-ink-950/15 bg-white/60 text-ink-800 hover:bg-white"}`}>{t.label}</button>
          ))}
        </div>
      </div>

      <div className="mt-10 space-y-12" aria-live="polite">
        {groups.map((g) =>
          g.items.length ? (
            <section key={g.key}>
              <h2 className="text-[22px] font-semibold text-ink-950">{g.title}</h2>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {g.items.map((l) => <li key={l.name}><LenderTile l={l} /></li>)}
              </ul>
            </section>
          ) : null,
        )}
        {total === 0 && (
          <div className="lg-strong p-8 text-center">
            <p className="text-[20px] font-semibold text-ink-950">No match for “{q}”</p>
            <p className="mx-auto mt-2 max-w-md text-[16px] text-ink-700">Your lender may still be covered. Call us and we will confirm.</p>
            <CallLink href={telHref} location="lenders_nomatch" className="btn-primary mt-5">{site.phone}</CallLink>
          </div>
        )}
      </div>
      <p className="lg-strong mt-12 p-6 text-[16px] leading-relaxed text-ink-800">{lenderNote}</p>
    </div>
  );
}
