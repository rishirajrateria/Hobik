import { pageMeta } from "@/lib/seo";
import { LenderDirectory } from "@/components/Lenders";
import { Testimonials } from "@/components/Testimonials";
import { CtaBand, HeroCtas, PageHero } from "@/components/Sections";
import { PhotoCredit } from "@/components/PhotoCredit";

export const metadata = pageMeta({
  title: "Our Clients | Lender and AMC Coverage",
  description: "Value Trust's lender and appraisal management company (AMC) coverage: the banks, credit unions, private lenders and AMCs we work with.",
  path: "/clients",
});

export default function ClientsPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Clients", path: "/clients" }]}
        eyebrow="Our clients"
        title={<>Lenders and Appraisal Management Companies (AMCs) we work with</>}
        answer="Our lender and appraisal management company coverage is listed below. AMC-specific arrangements are identified separately."
        aside={
          <div className="relative">
            <div className="orb -top-6 -right-4 h-28 w-28 sm:h-40 sm:w-40" aria-hidden="true" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/articles/financial-district.jpg" alt="Bank towers in Toronto's financial district" width={960} height={720} className="relative aspect-[4/3] w-full rounded-[32px] object-cover shadow-[0_40px_80px_-40px_rgba(22,22,22,0.5)]" />
            <div className="lg absolute bottom-5 left-5 max-w-[280px] p-5">
              <p className="text-[12px] font-semibold tracking-[0.16em] text-accent-600 uppercase">Banks, credit unions, private lenders and AMCs</p>
              <p className="mt-1 text-[16px] leading-snug text-ink-800">Reports prepared to lender standards.</p>
            </div>
            <PhotoCredit src="/articles/financial-district.jpg" />
          </div>
        }
      >
        <HeroCtas location="clients_hero" />
      </PageHero>
      <section className="container-x py-12"><LenderDirectory /></section>
      <Testimonials fallback />
      <CtaBand location="clients_bottom" />
    </>
  );
}
