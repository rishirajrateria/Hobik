import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import { serviceAreaRegions, serviceAreaSubtitle } from "@/lib/serviceAreas";
import { CoverageMap } from "@/components/CoverageMap";
import { Icon } from "@/components/Icon";
import { CtaLink } from "@/components/Tracked";
import { CtaBand, HeroCtas, PageHero } from "@/components/Sections";

export const metadata = pageMeta({
  title: "Appraisal Service Areas: GTHA, Niagara & Simcoe",
  description: "Appraisals across the Greater Toronto and Hamilton Area, Niagara Region and Simcoe County, with other Southern Ontario assignments considered case by case.",
  path: "/areas",
});

export default function AreasPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Coverage", path: "/areas" }]}
        eyebrow="Coverage area"
        title={<>GTHA, Niagara &amp; Simcoe</>}
        answer="We are based in Toronto. Our main coverage area is the Greater Toronto and Hamilton Area, Niagara Region and Simcoe County. We also complete appraisals on a case by case basis throughout the rest of Southern Ontario. If the property is outside our main coverage area, please still contact us. We will always try to work with you!"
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
          <div className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {serviceAreaRegions.map((r, i) => (
              <div key={r.id} className="lg flex flex-col overflow-hidden !p-0" data-reveal style={{ "--d": i % 4 } as React.CSSProperties}>
                <h3 className="border-b border-ink-950/[0.07] bg-accent-500/[0.12] px-6 py-4 text-[20px] font-semibold text-ink-950">{r.name}</h3>
                <ul className="flex-1 px-6 py-3">
                  {r.places.map((p) => (
                    <li key={p.name} className="border-b border-ink-950/[0.06] last:border-b-0">
                      {p.page ? (
                        <Link href={`/areas/${p.page}`} className="group flex items-center gap-2.5 py-2 text-[15px] text-ink-950 hover:text-accent-600">
                          <Icon name="pin" className="h-4 w-4 shrink-0 text-accent-600" /> <span className="underline-offset-4 group-hover:underline">{p.name}</span>
                        </Link>
                      ) : (
                        <span className="flex items-center gap-2.5 py-2 text-[15px] text-ink-950"><Icon name="pin" className="h-4 w-4 shrink-0 text-accent-600" /> {p.name}</span>
                      )}
                    </li>
                  ))}
                </ul>
                {r.note && <p className="border-t border-ink-950/[0.07] px-6 py-3 text-center text-[13px] font-medium text-accent-600">{r.note}</p>}
              </div>
            ))}
          </div>
          <div className="mt-10 text-center" data-reveal>
            <CtaLink href="/get-a-quote" location="areas_template" className="btn-primary">Request a quote for your property</CtaLink>
            <p className="mx-auto mt-5 max-w-xl text-[15px] text-ink-700">Other Southern Ontario assignments are considered case by case.</p>
          </div>
        </div>
      </section>
      <CtaBand location="areas_bottom" />
    </>
  );
}
