import credits from "@/lib/photo-credits.json";

type Credit = { author: string; license: string; page: string };

/** Small attribution line for a freely licensed photo (Creative Commons requires it). Renders nothing for public-domain or own photos. */
export function PhotoCredit({ src, className = "" }: { src: string; className?: string }) {
  const c = (credits as Record<string, Credit>)[src];
  if (!c || /^(CC0|Public domain)/i.test(c.license)) return null;
  return (
    <p className={`mt-2 text-right text-[11px] text-ink-700/70 ${className}`}>
      Photo: {c.author} ·{" "}
      <a href={c.page} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">{c.license}</a>
    </p>
  );
}
