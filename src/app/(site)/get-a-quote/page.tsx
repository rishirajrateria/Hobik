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

const assurances: [string, string, string][] = [
  ["tag", "Clear scope and fees", "We confirm the scope and fee before booking."],
  ["building", "Experience across property types", "Residential and commercial valuation experience."],
  ["calendar", "Clear timelines", "We confirm the expected delivery date before booking."],
];

export default function QuotePage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Request a Quote", path: "/get-a-quote" }]}
        eyebrow="Request a quote"
        title={<>Tell us about the property</>}
        answer="Share a few details about the property and what you need the appraisal for. We'll follow up with your fee, expected turnaround, and next steps."
        aside={<QuoteForm location="quote_page" />}
      >
        <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
          <span className="text-[16px] text-ink-800">Prefer to talk?</span>
          <CallLink href={telHref} location="quote_page" className="btn-outline"><Icon name="phone" className="h-4 w-4" /> Call {site.phone}</CallLink>
        </div>
        <p className="mt-3 text-[14px] text-ink-700">{site.hoursLabel}</p>
        <ul className="mt-9 max-w-lg divide-y divide-ink-950/[0.08] border-t border-ink-950/[0.08]">
          {assurances.map(([icon, t, d]) => (
            <li key={t} className="flex items-start gap-4 py-4">
              <Icon name={icon as "tag"} className="mt-0.5 h-6 w-6 shrink-0 text-accent-600" />
              <div>
                <p className="text-[16px] leading-snug font-semibold text-ink-950">{t}</p>
                <p className="mt-0.5 text-[14px] leading-snug text-ink-700">{d}</p>
              </div>
            </li>
          ))}
        </ul>
      </PageHero>
      <Testimonials />
      <section className="container-x py-20"><Process /></section>
    </>
  );
}
