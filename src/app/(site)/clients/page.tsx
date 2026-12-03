import { pageMeta } from "@/lib/seo";
import { amcs, lenders, throughAmcs } from "@/lib/lenders";
import { LenderDirectory } from "@/components/Lenders";
import { Testimonials } from "@/components/Testimonials";
import { CtaBand, HeroCtas, PageHero } from "@/components/Sections";

export const metadata = pageMeta({
  title: "Our Clients | Lender and AMC Coverage",
  description: `Value Trust's lender and appraisal management company coverage: ${amcs.length} AMCs and platforms, ${lenders.length} lenders and lending programs, and ${throughAmcs.length} more through Value Connect.`,
  path: "/clients",
});

export default function ClientsPage() {
  const stats: [number, string][] = [
    [amcs.length, "AMCs and platforms"],
    [lenders.length, "Lenders and programs"],
    [throughAmcs.length, "More via Value Connect"],
  ];
  return (
    <>
      <PageHero
        crumbs={[{ name: "Clients", path: "/clients" }]}
        eyebrow="Our clients"
        title={<>Lender and AMC coverage</>}
        answer="Our lender and appraisal management company coverage is listed below. AMC-specific arrangements are identified separately."
      >
        <dl className="mt-8 grid max-w-2xl grid-cols-3 gap-3">
          {stats.map(([n, l]) => (
            <div key={l} className="lg flex flex-col-reverse justify-end p-4">
              <dt className="mt-1 text-[12px] leading-snug text-ink-700 sm:text-[13px]">{l}</dt>
              <dd className="text-[30px] leading-none font-semibold text-ink-950 sm:text-[38px]">{n}</dd>
            </div>
          ))}
        </dl>
        <HeroCtas location="clients_hero" />
      </PageHero>
      <section className="container-x py-12"><LenderDirectory /></section>
      <Testimonials fallback />
      <CtaBand location="clients_bottom" />
    </>
  );
}
