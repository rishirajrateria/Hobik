import { getTestimonials } from "@/lib/content";
import { getGoogleReviews } from "@/lib/google-reviews";
import { ReviewsCarousel, StarRow, type ReviewItem } from "./ReviewsCarousel";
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


const searchLink = `https://www.google.com/search?q=${encodeURIComponent(`${site.name} Toronto reviews`)}`;

/**
 * The reviews to show. Priority: the reviews in Dashboard → Testimonials (the client's Google reviews,
 * with reviewer type), then live Google reviews when GOOGLE_PLACES_API_KEY is set.
 * `link` is where "See all reviews on Google" goes.
 */
async function loadReviews(service?: string, first?: string) {
  const all = await getTestimonials();
  let link = site.googleReviewsUrl || searchLink;
  if (all.length) {
    const ordered = service ? [...all.filter((t) => t.service === service), ...all.filter((t) => t.service !== service)] : all;
    const firstFirst = first ? [...ordered].sort((a, b) => Number(b.name === first) - Number(a.name === first)) : ordered;
    const items: ReviewItem[] = firstFirst.map((t) => ({ id: t.id, name: t.name, role: t.role ?? undefined, text: t.body, rating: t.rating }));
    return { items, link };
  }
  const live = await getGoogleReviews();
  if (live && live.reviews.length) {
    link = live.reviewsUrl;
    return { items: live.reviews.map((r) => ({ id: r.id, name: r.name, text: r.text, rating: r.rating, photo: r.photo })), link };
  }
  return { items: [] as ReviewItem[], link };
}

/**
 * Google reviews card: Google mark, business name, five stars, "5 Star · 50+ Reviews" (client-supplied),
 * a short line and a "Read our reviews" link.
 */
export function GoogleReviewsCard({ className = "" }: { className?: string }) {
  const g = site.googleRating;
  return (
    <div className={`lg-strong p-6 sm:p-7 ${className}`}>
      <div className="flex items-center gap-4">
        <GoogleG className="h-12 w-12" />
        <div>
          <p className="text-[19px] leading-tight font-semibold text-ink-950">{site.name}</p>
          <p className="mt-0.5 text-[12px] font-semibold tracking-[0.16em] text-ink-700/70 uppercase">Google reviews</p>
        </div>
      </div>
      <div className="mt-5"><StarRow n={g.stars} className="h-7 w-7" /></div>
      <p className="mt-2 text-[15px] font-semibold text-ink-800">{g.label} · {g.count} Reviews</p>
      <p className="mt-4 border-t border-ink-950/[0.08] pt-4 text-[16px] leading-relaxed text-ink-800">Trusted by homeowners, mortgage brokers and lenders for accurate, timely appraisals.</p>
      <a href={site.googleReviewsUrl || searchLink} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 border-b-2 border-accent-500 pb-1 text-[14px] font-bold tracking-[0.12em] text-accent-600 uppercase">
        Read our reviews <span aria-hidden="true">→</span>
      </a>
    </div>
  );
}

/**
 * Google reviews section: heading, "5 Star · 50+ Reviews" summary and a carousel showing a few
 * reviews at a time, with a "See all reviews on Google" button.
 * (`title` and `single` are accepted for older call sites and ignored.)
 */
export async function Testimonials({ service, first, dark = false, fallback = false }: { service?: string; first?: string; dark?: boolean; fallback?: boolean; title?: string; single?: boolean }) {
  const { items, link } = await loadReviews(service, first);
  const g = site.googleRating;
  if (!items.length) {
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
  const muted = dark ? "text-white/65" : "text-ink-700";

  return (
    <section className={`py-20 sm:py-24 ${dark ? "dark-glow" : ""}`} data-section="testimonials">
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
            <div>
              <StarRow n={g.stars} className="h-6 w-6" />
              <p className={`mt-1.5 text-[15px] font-semibold ${dark ? "text-paper" : "text-ink-950"}`}>{g.label} · {g.count} Reviews</p>
            </div>
          </div>
        </div>

        <div className="mt-10" data-reveal><ReviewsCarousel items={items} dark={dark} /></div>

        <div className="mt-8 flex justify-center" data-reveal>
          <a href={link} target="_blank" rel="noopener noreferrer" className={dark ? "btn-ghost" : "btn-ink"}>
            <GoogleG className="h-4 w-4" /> See all reviews on Google <span aria-hidden="true">→</span>
          </a>
        </div>
        <p className={`sr-only ${muted}`}>Reviews are from clients of Value Trust Appraisals Inc. on Google.</p>
      </div>
    </section>
  );
}
