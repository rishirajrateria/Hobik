import { pageMeta } from "@/lib/seo";
import { services, propertyTypes, whatWeDo } from "@/lib/services";
import { CtaBand, HeroCtas, JsonLd, PageHero, Process, SectionHead, WhatWeDo } from "@/components/Sections";
import { absUrl } from "@/lib/site";
import { PhotoCredit } from "@/components/PhotoCredit";

export const metadata = pageMeta({
  title: "Appraisal Services: Mortgage Financing, Non-Financing & Advisory",
  description: "Mortgage financing, non-financing (separation, tax, litigation, estates, power of sale, assessment appeals, expropriation) and advisory appraisals for every property type in the GTHA and Southern Ontario.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Appraisal services",
          itemListElement: services.map((s, i) => ({ "@type": "ListItem", position: i + 1, name: `${s.name} appraisal`, url: absUrl(`/services/${s.slug}`) })),
        }}
      />
      <PageHero
        crumbs={[{ name: "Services", path: "/services" }]}
        eyebrow="Our services"
        title={<>What we do</>}
        answer="We provide appraisal reports for residential, multi-residential, commercial, institutional, industrial and agricultural properties for a variety of use cases. We are accredited and in good standing with the Appraisal Institute of Canada (AIC), and all our reports are CUSPAP compliant."
        aside={
          <div className="relative">
            <div className="orb -top-6 -right-4 h-28 w-28 sm:h-40 sm:w-40" aria-hidden="true" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/articles/skyline.jpg" alt="Toronto skyline across the water" width={1200} height={800} className="relative aspect-[4/3] w-full rounded-[32px] object-cover shadow-[0_40px_80px_-40px_rgba(22,22,22,0.5)]" />
            <div className="lg absolute bottom-5 left-5 max-w-[280px] p-5">
              <p className="text-[12px] font-semibold tracking-[0.16em] text-accent-600 uppercase">Every property type</p>
              <p className="mt-1 text-[16px] leading-snug text-ink-800">Residential, multi-residential, commercial, institutional, industrial and agricultural.</p>
            </div>
            <PhotoCredit src="/articles/skyline.jpg" />
          </div>
        }
      >
        <HeroCtas location="services_hero" />
      </PageHero>
      <section className="container-x py-16"><WhatWeDo items={whatWeDo} /></section>
      <section className="py-16">
        <div className="container-x">
          <SectionHead eyebrow="Property types" title="What we appraise" />
          <div className="mt-12"><WhatWeDo items={propertyTypes} /></div>
        </div>
      </section>
      <section className="py-16">
        <div className="container-x">
          <SectionHead eyebrow="How it works" title="Simple from start to finish" />
          <div className="mt-14"><Process /></div>
        </div>
      </section>
      <CtaBand location="services_bottom" />
    </>
  );
}
