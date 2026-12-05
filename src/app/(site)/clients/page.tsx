import { pageMeta } from "@/lib/seo";
import { LenderDirectory } from "@/components/Lenders";
import { Testimonials } from "@/components/Testimonials";
import { CtaBand, HeroCtas, PageHero } from "@/components/Sections";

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
      >
        <HeroCtas location="clients_hero" />
      </PageHero>
      <section className="container-x py-12"><LenderDirectory /></section>
      <Testimonials fallback />
      <CtaBand location="clients_bottom" />
    </>
  );
}
