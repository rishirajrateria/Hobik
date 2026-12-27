import { pageMeta } from "@/lib/seo";
import { site, telHref } from "@/lib/site";
import { Icon } from "@/components/Icon";
import { QuoteForm } from "@/components/QuoteForm";
import { CallLink } from "@/components/Tracked";
import { PageHero } from "@/components/Sections";

export const metadata = pageMeta({
  title: "Contact Value Trust Appraisals Inc.",
  description: `Call ${site.phone} or email ${site.email} to talk through your appraisal, or request a quote online. Serving the GTHA, Niagara, Simcoe, Ottawa and Eastern Ontario.`,
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Contact", path: "/contact" }]}
        eyebrow="Contact us"
        title={<>How can we help with your appraisal?</>}
        answer="Tell us a little about the property and why you need an appraisal. We'll confirm the fee, expected turnaround, and next steps before you book."
        aside={<QuoteForm location="contact" />}
      >
        <span className="mt-8 block h-[3px] w-14 rounded-full bg-accent-500" aria-hidden="true" />
        <h2 className="mt-8 text-[26px] font-semibold text-ink-950">Prefer to talk it through?</h2>
        <p className="mt-2 max-w-md text-[17px] leading-relaxed text-ink-700">Not sure what type of appraisal you need? Give us a call. We&apos;re happy to help.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <CallLink href={telHref} location="contact_call" className="btn-outline"><Icon name="phone" className="h-4 w-4" /> Call {site.phone}</CallLink>
          <a href={`mailto:${site.email}`} className="btn-outline"><Icon name="mail" className="h-4 w-4" /> Email Us</a>
        </div>
        <p className="mt-6 text-[15px] text-ink-800"><strong className="font-semibold">Business hours</strong> · {site.hoursLabel}</p>
        <p className="mt-2 max-w-md text-[15px] leading-relaxed text-ink-700">Based in Toronto, serving the Greater Toronto and Hamilton Area, Niagara Region, Simcoe County, Ottawa and Eastern Ontario. Other Southern Ontario assignments considered case by case.</p>
      </PageHero>
    </>
  );
}
