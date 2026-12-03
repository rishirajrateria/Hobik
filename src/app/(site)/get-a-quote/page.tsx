import { pageMeta } from "@/lib/seo";
import { site, telHref } from "@/lib/site";
import { Icon } from "@/components/Icon";
import { QuoteForm } from "@/components/QuoteForm";
import { CallLink } from "@/components/Tracked";
import { PageHero, Process } from "@/components/Sections";
import { Testimonials } from "@/components/Testimonials";

export const metadata = pageMeta({
  title: "Request an Appraisal Quote",
  description: `Request a no-obligation quote for a residential, multi-residential, commercial, industrial, farm or institutional appraisal. Or call ${site.phone}.`,
  path: "/get-a-quote",
});

export default function QuotePage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Request a Quote", path: "/get-a-quote" }]}
        eyebrow="Request a quote"
        title={<>Tell us about the property</>}
        answer="Fill out some info and we will be in touch shortly. We'll confirm your fee and the earliest inspection time."
        aside={<QuoteForm location="quote_page" />}
      >
        <p className="mt-8 text-[16px] text-ink-700">Prefer to talk? Call <CallLink href={telHref} location="quote_page" className="font-semibold text-ink-950 underline decoration-ink-950/25 underline-offset-4 hover:decoration-accent-500">{site.phone}</CallLink></p>
      </PageHero>
      <section className="container-x pb-4">
        <ul className="grid gap-4 md:grid-cols-3">
          {[
            ["tag", "Clear scope and fees", "We confirm the scope and fee before booking."],
            ["building", "Experience across property types", "Residential and commercial valuation experience."],
            ["calendar", "Clear timelines", "We confirm the expected delivery date before booking."],
          ].map(([icon, t, d], i) => (
            <li key={t} className="lg flex items-center gap-4 px-5 py-5" data-reveal style={{ "--d": i } as React.CSSProperties}>
              <Icon name={icon as "tag"} className="h-7 w-7 shrink-0 text-accent-600" />
              <span className="self-stretch border-l border-ink-950/10" aria-hidden="true" />
              <div>
                <p className="text-[16px] leading-snug font-semibold text-ink-950">{t}</p>
                <p className="mt-1 text-[14px] leading-snug text-ink-700">{d}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
      <Testimonials />
      <section className="container-x py-20"><Process /></section>
    </>
  );
}
