import { pageMeta } from "@/lib/seo";
import { Vignette } from "@/components/Vignettes";
import { Testimonials } from "@/components/Testimonials";
import { CtaBand, HeroCtas, PageHero, SectionHead } from "@/components/Sections";

export const metadata = pageMeta({
  title: "Our Clients | Who We Work With",
  description: "Value Trust works with lenders, mortgage brokers, lawyers, accountants, executors, owners, investors and businesses across the GTHA and Southern Ontario.",
  path: "/clients",
});

const clients: { icon: string; name: string; text: string }[] = [
  { icon: "bank", name: "Lenders & mortgage brokers", text: "Current market value reports for mortgage financing." },
  { icon: "gavel", name: "Lawyers & paralegals", text: "Independent values for family law, estates, litigation and expropriation." },
  { icon: "receipt", name: "Accountants & tax professionals", text: "Supportable values for capital gains, change of use and related-party transfers." },
  { icon: "key", name: "Executors & estate trustees", text: "Date-of-death and current values to settle an estate." },
  { icon: "home", name: "Owners, buyers & sellers", text: "Marital separation, assessment appeals, and advice before you buy or sell." },
  { icon: "building", name: "Investors & businesses", text: "Multi-residential, commercial, industrial, farm and institutional property, or a whole portfolio." },
];

export default function ClientsPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Clients", path: "/clients" }]}
        eyebrow="Our clients"
        title={<>Who we work with</>}
        answer="We work with individuals, businesses, lenders and professionals across the GTHA and Southern Ontario, and we maintain clear communication with all parties involved."
      >
        <HeroCtas location="clients_hero" />
      </PageHero>
      <section className="container-x py-16">
        <SectionHead eyebrow="Clients" title="Appraisals for every kind of client" />
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {clients.map((c, i) => (
            <li key={c.name} className="lg flex flex-col p-6" data-reveal style={{ "--d": i % 3 } as React.CSSProperties}>
              <Vignette name={c.icon} mode="build" delay={(i % 3) * 0.12} className="mb-4 h-[84px] w-[112px]" />
              <h3 className="text-[22px] leading-snug font-semibold text-ink-950">{c.name}</h3>
              <p className="mt-2 text-[16px] leading-relaxed text-ink-700">{c.text}</p>
            </li>
          ))}
        </ul>
      </section>
      <Testimonials fallback />
      <CtaBand location="clients_bottom" />
    </>
  );
}
