import Link from "next/link";
import { notFound } from "next/navigation";
import { pageMeta } from "@/lib/seo";
import { getService, plain, services, type Service } from "@/lib/services";
import { serviceOptions } from "@/lib/defaultForms";
import { faqs as generalFaqs, cleanupFaq, turnaroundFaq } from "@/lib/faqs";
import { faqSchema, serviceSchema } from "@/lib/schema";
import { QuoteForm } from "@/components/QuoteForm";
import { Vignette } from "@/components/Vignettes";
import { Testimonials } from "@/components/Testimonials";
import { LenderMarquee } from "@/components/Lenders";
import { CtaBand, FaqList, HeroCtas, JsonLd, PageHero, Process, Rich, SectionHead } from "@/components/Sections";
import { ServiceAreaCards } from "@/components/ServiceAreaCards";
import { Icon } from "@/components/Icon";
import { CallLink } from "@/components/Tracked";
import { site, telHref } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const revalidate = 3600;
export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props) {
  const s = getService((await params).slug);
  if (!s) return {};
  return pageMeta({ title: `${s.name} Appraisal Toronto & Southern Ontario | AACI Appraiser`, description: `${plain(s.answer).slice(0, 150).replace(/\s\S*$/, "")}…`, path: `/services/${s.slug}` });
}

/** Pre-select the matching option in the quote form. */
function formDefaults(s: Service): Record<string, string> {
  if (s.group === "property") return { property_type: s.name };
  const opt = serviceOptions.find((o) => o.toLowerCase().startsWith(s.name.toLowerCase().slice(0, 8)));
  return opt && s.slug !== "non-financing-appraisal" ? { service: opt } : {};
}

/** Extra FAQs by service page (the client chose which pages get which). */
const EXTRA_FAQS: Record<string, { q: string; a: string }[]> = {
  "mortgage-financing-appraisal": [cleanupFaq],
  "marital-separation-appraisal": [cleanupFaq],
};

/** "Need a(n) ___ appraisal? Request a quote." wording per page. */
const CTA_NOUN: Record<string, string> = {
  "mortgage-financing-appraisal": "mortgage financing appraisal",
  "non-financing-appraisal": "non-financing appraisal",
  "advisory-consulting": "property valuation",
  "marital-separation-appraisal": "matrimonial & separation appraisal",
  "estate-appraisal": "estate appraisal",
  "tax-appraisal": "tax appraisal",
  "litigation-appraisal": "litigation appraisal",
  "power-of-sale-appraisal": "power of sale appraisal",
  "assessment-appeal-appraisal": "assessment appeal appraisal",
  "expropriation-appraisal": "expropriation appraisal",
  "residential-appraisal": "residential appraisal",
  "multi-residential-appraisal": "multi-residential appraisal",
  "commercial-appraisal": "commercial appraisal",
  "institutional-appraisal": "institutional appraisal",
  "industrial-appraisal": "industrial appraisal",
  "agricultural-appraisal": "agricultural appraisal",
};
const withArticle = (n: string) => `${/^[aeiou]/i.test(n) ? "an" : "a"} ${n}`;
/** Client wording that differs from "Need a(n) ___ appraisal?". */
const CTA_QUESTION: Record<string, string> = { "assessment-appeal-appraisal": "Need an appraisal for an assessment appeal?" };

/** Hero text: each paragraph of the client's copy, with **bold** supported. */
function heroAnswer(s: Service): React.ReactNode {
  const paras = s.answer.split("\n\n").map((p) => <p key={p}><Rich text={p} /></p>);
  if (!s.assignments) return <>{paras}</>;
  return (
    <>
      <p>{s.answer} {s.assignments.lead}</p>
      <ul className="!mt-5 space-y-2">
        {s.assignments.items.map((it) => {
          const [lead, rest] = it.split("|");
          return (
            <li key={it}>
              <details className="lg group !rounded-[18px] px-4 py-0.5 sm:px-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-3 text-[17px] font-semibold text-ink-950 [&::-webkit-details-marker]:hidden">
                  {lead}
                  <span className="relative h-3 w-3 shrink-0" aria-hidden="true">
                    <span className="absolute top-1/2 left-0 h-px w-3 bg-ink-950" />
                    <span className="absolute top-0 left-1/2 h-3 w-px bg-ink-950 transition-transform duration-300 group-open:scale-y-0" />
                  </span>
                </summary>
                <p className="pb-4 text-[16px] leading-relaxed text-ink-700">{rest}</p>
              </details>
            </li>
          );
        })}
      </ul>
      <p className="font-medium text-ink-950">{s.assignments.after}</p>
    </>
  );
}

/** Renders "(647) 783-8979" inside client copy as a call link. */
function WithPhone({ text, location }: { text: string; location: string }) {
  const i = text.indexOf(site.phone);
  if (i < 0) return <Rich text={text} />;
  return <>{text.slice(0, i)}<CallLink href={telHref} location={location} className="font-semibold text-ink-950 underline decoration-accent-500 underline-offset-4">{site.phone}</CallLink>{text.slice(i + site.phone.length)}</>;
}

export default async function ServicePage({ params }: Props) {
  const s = getService((await params).slug);
  if (!s) notFound();
  // Appraisal vs. home evaluation stays on every page; the "main purposes" FAQ is dropped from service pages.
  const evaluationFaq = s.noEvaluationFaq ? undefined : generalFaqs.find((f) => f.q.startsWith("What is the difference between a home appraisal"));
  const faq = [...s.faqs, ...(EXTRA_FAQS[s.slug] ?? []), ...(evaluationFaq ? [evaluationFaq] : []), turnaroundFaq].filter((f, i, all) => all.findIndex((x) => x.q === f.q) === i);
  const related = services.filter((x) => x.slug !== s.slug && x.group === s.group).slice(0, 4);

  return (
    <>
      <JsonLd data={[serviceSchema(s), faqSchema(faq)]} />
      <PageHero
        crumbs={[{ name: "Services", path: "/services" }, { name: s.name, path: `/services/${s.slug}` }]}
        eyebrow={s.group === "property" ? "Property type" : s.group === "use" ? "Non-financing appraisal" : "Service"}
        title={<>{s.heading ?? (s.slug === "advisory-consulting" ? s.name : `${s.name} ${s.group === "property" ? "appraisals" : "Appraisals"}`)}</>}
        answer={heroAnswer(s)}
        aside={<QuoteForm compact defaults={formDefaults(s)} location={`service_${s.slug}`} />}
      >
        <HeroCtas location={`service_${s.slug}_hero`} />
      </PageHero>

      {/* key facts */}
      <section className="container-x grid items-center gap-10 py-14 lg:grid-cols-12">
        <Vignette name={s.icon} className="mx-auto w-full max-w-[340px] lg:col-span-4" title={s.name} />
        <dl className="lg grid px-6 sm:grid-cols-3 lg:col-span-8">
          {s.highlights.map((h, i) => (
            <div key={h.label} className={`py-6 ${i > 0 ? "border-t border-ink-100 sm:border-t-0 sm:border-l sm:pl-6" : ""}`}>
              <dt className="text-[12px] font-semibold tracking-[0.16em] text-accent-600 uppercase">{h.label}</dt>
              <dd className="mt-2 font-display text-[24px] leading-snug font-medium text-ink-950">{h.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* what you get + who it's for */}
      <section className="container-x grid gap-14 pb-20 lg:grid-cols-12">
        <div className={s.hideWhoFor ? "lg:col-span-12" : "lg:col-span-7"} data-reveal>
          <h2 className="text-[32px] font-semibold text-ink-950">{s.bulletsHeading ?? "What your report includes"}</h2>
          <ul className="mt-6 lg !rounded-[24px] px-5 sm:px-6">
            {s.bullets.map((b) => (
              <li key={b} className="flex gap-4 border-b border-ink-100 py-4 text-[17px] text-ink-800">
                <span className="mt-[0.6em] h-[5px] w-[5px] shrink-0 bg-accent-500" aria-hidden="true" />
                {s.bulletLinks?.[b] ? (
                  <Link href={`/services/${s.bulletLinks[b]}`} className="group flex flex-1 items-center justify-between gap-3 font-semibold text-ink-950 hover:text-accent-600">
                    <span className="underline decoration-accent-500/50 underline-offset-4 group-hover:decoration-accent-500">{b}</span>
                    <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
                  </Link>
                ) : (() => { const [lead, rest] = b.split("|"); return rest ? <span><strong className="font-semibold text-ink-950">{lead}</strong> {rest}</span> : b; })()}
              </li>
            ))}
          </ul>
        </div>
        {!s.hideWhoFor && (
        <div className="lg:col-span-5" data-reveal>
          <h2 className="text-[32px] font-semibold text-ink-950">Who it&apos;s for</h2>
          <ul className="mt-6 lg !rounded-[24px] px-5 sm:px-6">
            {s.forWho.map((w) => {
              const [lead, rest] = w.split("|");
              return (
                <li key={w} className="border-b border-ink-100 py-4 text-[17px] leading-snug text-ink-800">
                  {rest ? <><strong className="font-semibold text-ink-950">{lead}</strong> <WithPhone text={rest} location={`service_${s.slug}_who`} /></> : <span className="text-[19px] font-medium text-ink-950">{lead}</span>}
                </li>
              );
            })}
          </ul>
        </div>
        )}
      </section>

      {s.callout && (
        <section className="container-x pb-20">
          <div className="lg !rounded-[28px] p-6 sm:p-9" data-reveal>
            <p className="text-[20px] leading-relaxed text-ink-950 sm:text-[22px]"><strong className="font-semibold">{s.callout.lead}</strong> <WithPhone text={s.callout.text} location={`service_${s.slug}_callout`} /></p>
          </div>
        </section>
      )}

      <Testimonials service={s.name} first={s.firstReviewer} dark single />

      <section className="py-20 sm:py-24">
        <div className="container-x">
          <SectionHead eyebrow="The process" title="Booked, inspected, delivered" />
          <div className="mt-12"><Process /></div>
        </div>
      </section>

      <section className="py-20">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHead eyebrow="FAQ" title="Questions" />
          </div>
          <div className="lg:col-span-8"><FaqList items={faq} /></div>
        </div>
      </section>

      {s.slug === "mortgage-financing-appraisal" && (
      <section className="py-20">
        <div className="container-x">
          <SectionHead eyebrow="Our Clients" title={<>Lenders and AMCs<br />we work with</>} />
          <div className="mt-10"><LenderMarquee /></div>
        </div>
      </section>
      )}

      <section className="py-20" id="service-areas">
        <div className="container-x">
          <SectionHead eyebrow="Coverage" title={site.coverage} />
          <p className="mt-4 max-w-2xl text-[16px] leading-relaxed text-ink-700">We serve the Greater Toronto and Hamilton Area, Niagara Region, Simcoe County, Ottawa and Eastern Ontario.</p>
          <p className="mt-3 max-w-2xl text-[16px] leading-relaxed text-ink-700"><strong className="font-semibold text-ink-950">Is your property elsewhere in Southern Ontario?</strong> We&apos;d still love to hear from you. Tell us where the property is and what you need the appraisal for, and we&apos;ll do our best to accommodate your request. <Link href="/areas" className="font-semibold text-ink-950 underline decoration-accent-500 underline-offset-4">See the coverage map</Link>.</p>
          <div className="mt-10"><ServiceAreaCards /></div>
        </div>
      </section>

      {related.length > 0 && (
      <section className="pb-20">
        <div className="container-x">
          <h2 className="text-[12px] font-semibold tracking-[0.16em] text-accent-600 uppercase">{s.group === "property" ? "Other property types" : "Related services"}</h2>
          <ul className={`mt-5 grid gap-4 sm:grid-cols-2 ${related.length >= 4 ? "lg:grid-cols-4" : related.length === 3 ? "lg:grid-cols-3" : ""}`}>
            {related.map((r, i) => (
              <li key={r.slug} className="flex" data-reveal style={{ "--d": i % 4 } as React.CSSProperties}>
                <Link href={`/services/${r.slug}`} className="lg lift group flex w-full flex-col !rounded-[24px] p-5 sm:p-6">
                  <span className="font-display text-[20px] leading-snug text-ink-950 decoration-accent-500 underline-offset-4 group-hover:underline">{r.name}</span>
                  <span className="mt-2 block text-[14px] leading-relaxed text-ink-700">{r.short}</span>
                  <span className="mt-auto inline-flex items-center gap-2 pt-5 text-[14px] font-semibold text-accent-600">
                    Learn more <Icon name="arrow" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      )}

      <CtaBand title={<>{CTA_QUESTION[s.slug] ?? `Need ${withArticle(CTA_NOUN[s.slug] ?? `${s.name.toLowerCase()} appraisal`)}?`}<br />Request a quote.</>} location={`service_${s.slug}_bottom`} />
    </>
  );
}
