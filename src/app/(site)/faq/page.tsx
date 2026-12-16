import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import { faqs } from "@/lib/faqs";
import { services, whatWeDo } from "@/lib/services";
import { faqSchema } from "@/lib/schema";
import { ContentTabs, CtaBand, FaqList, HeroCtas, JsonLd, PageHero } from "@/components/Sections";

export const metadata = pageMeta({
  title: "FAQ & Articles | Value Trust Appraisals Inc.",
  description: "Appraisal vs. home evaluation, the main purposes of an appraisal, preparing for the inspection, AACI vs. CRA designations, coverage area and payment methods.",
  path: "/faq",
});

export default function FaqPage() {
  // One group per service, in the order of the Services page (mortgage financing, matrimonial & separation, etc.).
  const groups = [...whatWeDo, ...services.filter((s) => s.group === "property")].filter((s) => s.faqs.length > 0);
  const all = [...faqs, ...groups.flatMap((s) => s.faqs)];
  return (
    <>
      <JsonLd data={faqSchema(all)} />
      <PageHero crumbs={[{ name: "FAQ", path: "/faq" }]} eyebrow="FAQ & articles" title={<>Frequently asked questions</>}>
        <ContentTabs active="faq" />
        <HeroCtas location="faq_hero" />
      </PageHero>
      <section className="container-x py-20">
        <div className="mx-auto max-w-3xl space-y-12">
          <div>
            <h2 className="mb-6 text-2xl font-medium text-ink-950">General</h2>
            <FaqList items={faqs} />
          </div>
          <div>
            <h2 className="mb-2 text-2xl font-medium text-ink-950">By service</h2>
            <p className="mb-8 text-[16px] text-ink-700">Questions grouped by the service they relate to.</p>
            <div className="space-y-10">
              {groups.map((s) => (
                <div key={s.slug}>
                  <h3 className="mb-4 text-[20px] font-semibold text-ink-950"><Link href={`/services/${s.slug}`} className="underline decoration-accent-500 underline-offset-4">{s.name}</Link></h3>
                  <FaqList items={s.faqs} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <CtaBand location="faq_bottom" />
    </>
  );
}
