"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export type ReviewItem = { id: string; name: string; role?: string; text: string; rating: number; photo?: string };

export function StarRow({ n = 5, className = "h-4 w-4" }: { n?: number; className?: string }) {
  return (
    <span className="inline-flex gap-0.5" role="img" aria-label={`${n} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => (
        <svg key={i} viewBox="0 0 24 24" className={`${className} ${i < n ? "text-[#f5a623]" : "text-ink-950/15"}`} fill="currentColor" aria-hidden="true">
          <path d="M12 2.5l2.9 6.1 6.6.9-4.8 4.6 1.2 6.6L12 17.5 6.1 20.7l1.2-6.6L2.5 9.5l6.6-.9z" />
        </svg>
      ))}
    </span>
  );
}

const initialsOf = (name: string) => name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join("").toUpperCase() || "?";

function Card({ r, dark }: { r: ReviewItem; dark: boolean }) {
  const [open, setOpen] = useState(false);
  const long = r.text.length > 230;
  return (
    <figure className={`flex h-full flex-col p-6 sm:p-7 ${dark ? "lg-dark" : "lg-strong"}`}>
      <svg viewBox="0 0 32 32" className="h-7 w-7 text-accent-500" fill="currentColor" aria-hidden="true"><path d="M13 7C8.6 8.8 6 12.5 6 17.5V25h8.5v-8.5H10c0-2.7 1.2-4.6 3.6-5.6zM26 7c-4.4 1.8-7 5.5-7 10.5V25h8.5v-8.5H23c0-2.7 1.2-4.6 3.6-5.6z" /></svg>
      <blockquote className={`mt-4 text-[15px] leading-relaxed whitespace-pre-line ${dark ? "text-white/85" : "text-ink-800"} ${open ? "" : "line-clamp-[8]"}`}>{r.text}</blockquote>
      {long && (
        <button type="button" onClick={() => setOpen(!open)} className={`mt-2 w-fit text-[13px] font-semibold underline underline-offset-4 ${dark ? "text-accent-300" : "text-accent-600"}`} aria-expanded={open}>
          {open ? "Show less" : "Read more"}
        </button>
      )}
      <figcaption className="mt-auto flex items-center gap-3 pt-6">
        {r.photo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={r.photo} alt="" width={40} height={40} referrerPolicy="no-referrer" loading="lazy" className="h-10 w-10 shrink-0 rounded-full object-cover" />
        ) : (
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-[13px] font-bold text-ink-950" style={{ background: "linear-gradient(135deg, #f6d08a, #e8a941 60%, #c98a22)" }}>{initialsOf(r.name)}</span>
        )}
        <span className="min-w-0 flex-1">
          <span className={`block truncate text-[15px] font-semibold ${dark ? "text-paper" : "text-ink-950"}`}>{r.name}</span>
          {r.role && <span className={`block truncate text-[13px] ${dark ? "text-white/60" : "text-ink-700"}`}>{r.role}</span>}
        </span>
        <StarRow n={r.rating} className="h-3.5 w-3.5" />
      </figcaption>
    </figure>
  );
}

/** Shows 3 reviews at a time on desktop (2 on tablets, 1 on phones). Arrows move one page at a time. */
export function ReviewsCarousel({ items, dark = false }: { items: ReviewItem[]; dark?: boolean }) {
  const ref = useRef<HTMLUListElement>(null);
  const [pos, setPos] = useState({ first: 0, last: 0, start: true, end: false });

  const measure = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    const kids = Array.from(el.children) as HTMLElement[];
    const left = el.scrollLeft;
    const right = left + el.clientWidth;
    let first = -1, last = 0;
    kids.forEach((k, i) => {
      const mid = k.offsetLeft - el.offsetLeft + k.offsetWidth / 2;
      if (mid >= left && mid <= right) { if (first < 0) first = i; last = i; }
    });
    setPos({ first: Math.max(first, 0), last, start: left <= 4, end: left + el.clientWidth >= el.scrollWidth - 4 });
  }, []);

  useEffect(() => {
    measure();
    const el = ref.current;
    if (!el) return;
    el.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure);
    return () => { el.removeEventListener("scroll", measure); window.removeEventListener("resize", measure); };
  }, [measure, items.length]);

  const go = (dir: 1 | -1) => {
    const el = ref.current;
    if (!el) return;
    el.scrollBy({ left: dir * (el.clientWidth + 16), behavior: "smooth" });
  };
  const btn = `grid h-12 w-12 place-items-center rounded-full border transition-colors disabled:opacity-35 ${dark ? "border-white/25 bg-white/10 text-white hover:bg-white/20" : "border-ink-950/15 bg-white text-ink-950 hover:bg-ink-950 hover:text-white"}`;

  return (
    <div>
      <ul ref={ref} className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" aria-label="Google reviews" tabIndex={0}>
        {items.map((r) => (
          <li key={r.id} className="flex shrink-0 basis-full snap-start sm:basis-[calc(50%-8px)] lg:basis-[calc(33.333%-11px)]">
            <div className="w-full"><Card r={r} dark={dark} /></div>
          </li>
        ))}
      </ul>
      <div className="mt-4 flex items-center justify-between gap-4">
        <p className={`text-[14px] tabular-nums ${dark ? "text-white/65" : "text-ink-700"}`} aria-live="polite">
          {pos.first + 1}{pos.last > pos.first ? `–${pos.last + 1}` : ""} of {items.length}
        </p>
        <div className="flex gap-2">
          <button type="button" onClick={() => go(-1)} disabled={pos.start} className={btn} aria-label="Previous reviews">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 5l-7 7 7 7" /></svg>
          </button>
          <button type="button" onClick={() => go(1)} disabled={pos.end} className={btn} aria-label="Next reviews">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 5l7 7-7 7" /></svg>
          </button>
        </div>
      </div>
    </div>
  );
}
