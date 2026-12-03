import { getTestimonials } from "@/lib/content";
import { getGoogleReviews } from "@/lib/google-reviews";
import { site } from "@/lib/site";

/** Google "G" mark. */
export function GoogleG({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
      <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
    </svg>
  );
}

function Stars({ n }: { n: number }) {
  return (
    <span className="text-[16px] tracking-[0.12em] text-[#f5a623]" aria-label={`${n} out of 5 stars`}>
      {"★".repeat(n)}
      <span className="text-ink-950/15">{"★".repeat(5 - n)}</span>
    </span>
  );
}

/** One review as shown on a card, whether it comes live from Google or from the dashboard. */
type Item = { id: string; name: string; photo?: string; profileUrl?: string; rating: number; text: string; meta: string; google: boolean; service?: string | null };

/**
 * Live Google reviews when GOOGLE_PLACES_API_KEY is set, otherwise the reviews added in the dashboard.
 * `link` is where "Read our reviews" goes: the real review page, or a Google search until we have one.
 */
async function loadReviews() {
  const live = await getGoogleReviews();
  const searchLink = `https://www.google.com/search?q=${encodeURIComponent(`${site.name} Toronto reviews`)}`;
  if (live && live.reviews.length) {
    const items: Item[] = live.reviews.map((r) => ({ id: r.id, name: r.name, photo: r.photo, profileUrl: r.profileUrl, rating: r.rating, text: r.text, meta: r.when, google: true }));
    return { items, rating: live.rating, count: live.count, link: live.reviewsUrl, writeLink: live.writeUrl, live: true };
  }
  const all = await getTestimonials();
  const items: Item[] = all.map((t) => ({
    id: t.id,
    name: t.name,
    rating: t.rating,
    text: t.body,
    meta: [t.location, t.createdAt.toLocaleDateString("en-CA", { month: "long", year: "numeric" })].filter(Boolean).join(" · "),
    google: (t.source ?? "Google").toLowerCase().includes("google"),
    service: t.service,
  }));
  const rating = items.length ? items.reduce((s, t) => s + t.rating, 0) / items.length : 0;
  return { items, rating, count: items.length, link: site.googleReviewsUrl || searchLink, writeLink: site.googleReviewsUrl || "", live: false };
}

function Avatar({ it }: { it: Item }) {
  if (it.photo) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={it.photo} alt="" width={44} height={44} referrerPolicy="no-referrer" loading="lazy" className="h-11 w-11 shrink-0 object-cover" />;
  }
  return <span className="grid h-11 w-11 shrink-0 place-items-center bg-accent-500 text-[18px] font-bold text-ink-950">{(it.name || "?").slice(0, 1).toUpperCase()}</span>;
}

/**
 * Compact Google reviews card: Google mark, business name, rating and count (only when real reviews
 * exist), a short line and a "Read our reviews" link.
 */
export async function GoogleReviewsCard({ className = "" }: { className?: string }) {
  const r = await loadReviews();
  return (
    <div className={`lg-strong p-6 ${className}`}>
      <div className="flex items-center gap-4">
        <GoogleG className="h-12 w-12" />
        <div>
          <p className="text-[19px] leading-tight font-semibold text-ink-950">{site.name}</p>
          <p className="mt-0.5 text-[12px] font-semibold tracking-[0.16em] text-ink-700/70 uppercase">Google reviews</p>
        </div>
      </div>
      {r.count > 0 && (
        <div className="mt-5 flex items-center gap-3 border-b border-ink-950/[0.08] pb-5">
          <Stars n={Math.round(r.rating)} />
          <span className="text-[14px] font-semibold text-ink-700">{r.rating.toFixed(1)} · {r.count} review{r.count === 1 ? "" : "s"}</span>
        </div>
      )}
      <p className={`text-[16px] leading-relaxed text-ink-800 ${r.count ? "mt-5" : "mt-5 border-t border-ink-950/[0.08] pt-5"}`}>See what our clients say about working with Value Trust.</p>
      <a href={r.link} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 border-b-2 border-accent-500 pb-1 text-[14px] font-bold tracking-[0.12em] text-accent-600 uppercase">
        Read our reviews <span aria-hidden="true">→</span>
      </a>
    </div>
  );
}

/**
 * Google-style review strip: rating summary, "Read our reviews" / "Write a review" buttons and a
 * swipeable row of review cards. Shows live Google reviews when configured, else the dashboard reviews.
 * (`title` and `single` are accepted for older call sites and ignored.)
 */
export async function Testimonials({ service, dark = false, fallback = false }: { service?: string; dark?: boolean; fallback?: boolean; title?: string; single?: boolean }) {
  const r = await loadReviews();
  const all = r.items;
  if (!all.length) {
    // No reviews yet: optionally show the compact "Read our reviews" card instead.
    return fallback ? (
      <section className="py-20 sm:py-24" data-section="testimonials">
        <div className="container-x grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7" data-reveal>
            <h2 className="text-[34px] leading-[1.1] font-semibold text-ink-950 sm:text-[44px]">What our clients say</h2>
            <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-ink-700">Read what clients have shared about their experience with Value Trust on Google.</p>
          </div>
          <div className="lg:col-span-5" data-reveal><GoogleReviewsCard /></div>
        </div>
      </section>
    ) : null;
  }
  const list = service ? [...all.filter((t) => t.service === service), ...all.filter((t) => t.service !== service)] : all;
  const muted = dark ? "text-white/65" : "text-ink-700";

  return (
    <section className={`py-20 sm:py-24 ${dark ? "dark-glow" : ""}`} data-section="testimonials" data-live-google={r.live || undefined}>
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div data-reveal>
            <span className="flex items-center gap-2.5">
              <GoogleG />
              <span className={`text-[13px] font-semibold tracking-[0.16em] uppercase ${dark ? "text-accent-300" : "text-accent-600"}`}>Google reviews</span>
            </span>
            <h2 className={`mt-4 text-[34px] leading-[1.1] font-semibold sm:text-[44px] ${dark ? "text-paper" : "text-ink-950"}`}>What our clients say</h2>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3" data-reveal>
            <div className={dark ? "text-paper" : "text-ink-950"}>
              <p className="text-[40px] leading-none font-semibold tabular-nums">{r.rating.toFixed(1)}</p>
              <div className="mt-1.5"><Stars n={Math.round(r.rating)} /></div>
              <p className={`mt-1 text-[13px] ${muted}`}>{r.count} Google review{r.count === 1 ? "" : "s"}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href={r.link} target="_blank" rel="noopener noreferrer" className="btn-outline">
                <GoogleG className="h-4 w-4" /> Read our reviews
              </a>
              {r.writeLink && (
                <a href={r.writeLink} target="_blank" rel="noopener noreferrer" className="btn-primary">Write a review</a>
              )}
            </div>
          </div>
        </div>

        <ul className="-mx-5 mt-10 flex snap-x scroll-px-5 gap-4 overflow-x-auto px-5 pb-4 sm:-mx-8 sm:scroll-px-8 sm:px-8 lg:-mx-12 lg:scroll-px-12 lg:px-12 [scrollbar-width:thin]">
          {list.map((t) => (
            <li key={t.id} className="snap-start">
              <figure className={`flex h-full w-[300px] flex-col p-6 sm:w-[360px] ${dark ? "lg-dark" : "lg-strong"}`}>
                <div className="flex items-center gap-3">
                  <Avatar it={t} />
                  <div className="min-w-0 flex-1">
                    {t.profileUrl ? (
                      <a href={t.profileUrl} target="_blank" rel="noopener noreferrer" className={`block truncate text-[16px] font-semibold ${dark ? "text-paper" : "text-ink-950"}`}>{t.name}</a>
                    ) : (
                      <p className={`truncate text-[16px] font-semibold ${dark ? "text-paper" : "text-ink-950"}`}>{t.name}</p>
                    )}
                    <p className={`truncate text-[13px] ${muted}`}>{t.meta}</p>
                  </div>
                  {t.google && <GoogleG className="h-5 w-5 shrink-0" />}
                </div>
                <div className="mt-4"><Stars n={t.rating} /></div>
                <blockquote className={`mt-3 line-clamp-6 text-[15px] leading-relaxed ${dark ? "text-white/85" : "text-ink-800"}`}>{t.text}</blockquote>
                {r.live && <a href={r.link} target="_blank" rel="noopener noreferrer" className={`mt-3 text-[13px] font-semibold underline underline-offset-4 ${dark ? "text-accent-300" : "text-accent-600"}`}>Read on Google</a>}
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
