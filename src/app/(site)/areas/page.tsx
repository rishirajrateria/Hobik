import { pageMeta } from "@/lib/seo";
import { serviceAreaSubtitle } from "@/lib/serviceAreas";
import { CoverageMap } from "@/components/CoverageMap";
import { ServiceAreaCards } from "@/components/ServiceAreaCards";
import { CtaLink } from "@/components/Tracked";
import { CtaBand, HeroCtas, PageHero } from "@/components/Sections";

export const metadata = pageMeta({
  title: "Appraisal Service Areas: GTHA to Eastern Ontario",
  description: "Appraisals across the Greater Toronto and Hamilton Area, Niagara Region, Simcoe County and Eastern Ontario, with other Southern Ontario assignments considered case by case.",
  path: "/areas",
});

export default function AreasPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Coverage", path: "/areas" }]}
        eyebrow="Coverage area"
        title={<>GTHA, Niagara, Simcoe, Ottawa &amp; Eastern Ontario</>}
        answer="We are based in Toronto. Our main coverage area is the Greater Toronto and Hamilton Area, Niagara Region, Simcoe County, Ottawa and Eastern Ontario (Lanark, Leeds & Grenville, Stormont, Dundas & Glengarry, and Prescott & Russell). We also complete appraisals on a case by case basis throughout the rest of Southern Ontario. If the property is outside our main coverage area, please still contact us. We will always try to work with you!"
      >
        <HeroCtas location="areas_hero" />
      </PageHero>
      <section className="container-x pb-4"><CoverageMap /></section>

      <section className="py-20" id="service-areas">
        <div className="container-x">
          <div className="text-center" data-reveal>
            <h2 className="text-[34px] leading-[1.1] font-semibold text-ink-950 sm:text-[46px]">Appraisal service areas</h2>
            <p className="mt-3 text-[17px] text-ink-700">{serviceAreaSubtitle}</p>
          </div>
          <div className="mt-12"><ServiceAreaCards /></div>
          <div className="mt-10 text-center" data-reveal>
            <CtaLink href="/get-a-quote" location="areas_template" className="btn-primary">Request a quote for your property</CtaLink>
          </div>
        </div>
      </section>
      <CtaBand location="areas_bottom" />
    </>
  );
}
