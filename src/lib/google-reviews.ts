import { site } from "./site";

/**
 * Live Google Business Profile reviews via the Places API (New).
 *
 * Needs GOOGLE_PLACES_API_KEY. GOOGLE_PLACE_ID is optional: when it is missing, the business is
 * found by name once (Text Search) and the match is checked against the company name.
 * Google returns at most the 5 most relevant reviews, plus the overall rating and review count.
 * Responses are cached for an hour. Returns null when not configured or on any error, and the
 * site falls back to the reviews added in the dashboard.
 */
export type GoogleReview = {
  id: string;
  name: string;
  photo?: string;
  profileUrl?: string;
  rating: number;
  text: string;
  when: string;
};

export type GoogleReviews = {
  placeId: string;
  rating: number;
  count: number;
  reviews: GoogleReview[];
  /** All reviews on Google. */
  reviewsUrl: string;
  /** Leave a review. */
  writeUrl: string;
};

const BASE = process.env.GOOGLE_PLACES_API_BASE || "https://places.googleapis.com";
const HOUR = 3600;

async function findPlaceId(key: string): Promise<string | null> {
  const res = await fetch(`${BASE}/v1/places:searchText`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "X-Goog-Api-Key": key, "X-Goog-FieldMask": "places.id,places.displayName" },
    body: JSON.stringify({ textQuery: `${site.name} Toronto Ontario`, regionCode: "CA", maxResultCount: 3 }),
    next: { revalidate: 24 * HOUR },
  });
  if (!res.ok) return null;
  const data = (await res.json()) as { places?: { id: string; displayName?: { text?: string } }[] };
  const hit = data.places?.find((p) => /value\s*trust/i.test(p.displayName?.text ?? ""));
  return hit?.id ?? null;
}

export async function getGoogleReviews(): Promise<GoogleReviews | null> {
  const key = process.env.GOOGLE_PLACES_API_KEY;
  if (!key) return null;
  try {
    const placeId = process.env.GOOGLE_PLACE_ID || (await findPlaceId(key));
    if (!placeId) return null;
    const res = await fetch(`${BASE}/v1/places/${encodeURIComponent(placeId)}?languageCode=en`, {
      headers: { "X-Goog-Api-Key": key, "X-Goog-FieldMask": "id,displayName,rating,userRatingCount,reviews" },
      next: { revalidate: HOUR },
    });
    if (!res.ok) return null;
    const p = (await res.json()) as {
      rating?: number;
      userRatingCount?: number;
      reviews?: {
        name?: string;
        rating?: number;
        relativePublishTimeDescription?: string;
        text?: { text?: string };
        originalText?: { text?: string };
        authorAttribution?: { displayName?: string; uri?: string; photoUri?: string };
      }[];
    };
    const reviews: GoogleReview[] = (p.reviews ?? [])
      .map((r, i) => ({
        id: r.name ?? `g-${i}`,
        name: r.authorAttribution?.displayName ?? "Google user",
        photo: r.authorAttribution?.photoUri,
        profileUrl: r.authorAttribution?.uri,
        rating: Math.max(1, Math.min(5, Math.round(r.rating ?? 5))),
        text: (r.text?.text ?? r.originalText?.text ?? "").trim(),
        when: r.relativePublishTimeDescription ?? "",
      }))
      .filter((r) => r.text.length > 0);
    return {
      placeId,
      rating: p.rating ?? 0,
      count: p.userRatingCount ?? reviews.length,
      reviews,
      reviewsUrl: `https://search.google.com/local/reviews?placeid=${encodeURIComponent(placeId)}`,
      writeUrl: `https://search.google.com/local/writereview?placeid=${encodeURIComponent(placeId)}`,
    };
  } catch {
    return null;
  }
}
