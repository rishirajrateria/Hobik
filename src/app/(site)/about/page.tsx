import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import { team } from "@/lib/team";
import { absUrl } from "@/lib/site";
import { GoogleReviewsCard } from "@/components/Testimonials";
import { AicBadge, Breadcrumbs, CtaBand, HeroCtas, JsonLd, SectionHead } from "@/components/Sections";
import { PhotoCredit } from "@/components/PhotoCredit";
import { Vignette } from "@/components/Vignettes";

export const metadata = pageMeta({
  title: "About Us | Value Trust Appraisals Inc.",
  description: "Value Trust specializes in real estate appraisals and advisory services within Southern Ontario. Meet the team, led by Hobikh Baleswaran, P. App., AACI.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={team.map((m) => ({
          "@context": "https://schema.org",
          "@type": "Person",
          name: m.name,
          jobTitle: m.title,
          ...(m.credentials ? { honorificSuffix: m.credentials } : {}),
          image: absUrl(m.photo),
          url: absUrl(`/team/${m.slug}`),
          knowsLanguage: m.languages,
          worksFor: { "@id": absUrl("/#business") },
        }))}
      />
      {/* HERO: text left, photo with a glass fact card right */}
      <section>
        <div className="container-x grid items-center gap-12 pt-10 pb-12 sm:pb-16 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Breadcrumbs items={[{ name: "About Us", path: "/about" }]} />
            <div className="mt-8 animate-fade-up"><span className="eyebrow">About us</span></div>
            <h1 className="mt-5 animate-fade-up text-[40px] leading-[1.06] font-semibold text-ink-950 [animation-delay:60ms] sm:text-[52px] lg:text-[56px]">Your trusted expert in real estate valuations</h1>
            <p className="mt-6 max-w-xl animate-fade-up text-[18px] leading-relaxed text-ink-700 [animation-delay:120ms]">Value Trust specializes in real estate appraisals and advisory services within Southern Ontario. Our mission is to deliver independent, reliable, and professional appraisal reports that empower informed decision-making for our clients.</p>
            <div className="animate-fade-up [animation-delay:180ms]"><HeroCtas location="about_hero" /></div>
          </div>
          <div className="relative animate-fade-up [animation-delay:200ms] lg:col-span-6">
            <div className="orb -top-8 -right-6 h-32 w-32 sm:h-44 sm:w-44" aria-hidden="true" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/about/hero.jpg" alt="Houses on a residential street in Toronto" width={1400} height={1000} className="relative aspect-[4/3] w-full rounded-[32px] object-cover shadow-[0_40px_80px_-40px_rgba(22,22,22,0.5)]" />
            <div className="lg absolute bottom-5 left-5 max-w-[300px] p-5 sm:bottom-6 sm:left-6">
              <p className="text-[12px] font-semibold tracking-[0.16em] text-accent-600 uppercase">Led by</p>
              <p className="mt-1 text-[20px] leading-tight font-semibold text-ink-950">Hobikh Baleswaran, <span className="whitespace-nowrap">P. App., AACI</span></p>
              <p className="mt-1.5 text-[14px] leading-snug text-ink-700">10+ years in valuation, property taxation and assessment</p>
            </div>
            <PhotoCredit src="/about/hero.jpg" />
          </div>
        </div>
      </section>

      <section className="container-x py-12">
        <div className="grid gap-6 md:grid-cols-3">
          <div className="lg flex flex-col p-7" data-reveal>
            <h2 className="text-[26px] font-semibold text-ink-950">Customer experience</h2>
            <p className="mt-3 text-[16px] leading-relaxed text-ink-700">Trusted by homeowners, mortgage brokers, lawyers, accountants and lenders for accurate, timely appraisals.</p>
            <GoogleReviewsCard className="mt-6 !shadow-none" />
          </div>
          <div className="lg flex flex-col p-7" data-reveal style={{ "--d": 1 } as React.CSSProperties}>
            <h2 className="text-[26px] font-semibold text-ink-950">Expertise</h2>
            <p className="mt-3 text-[16px] leading-relaxed text-ink-700">Led by Hobikh Baleswaran, P. App., AACI, with over 10 years of valuation experience across a multitude of property types and intended uses. We prepare our reports in accordance with the Canadian Uniform Standards of Professional Appraisal Practice (CUSPAP), established by the Appraisal Institute of Canada (AIC).</p>
            <Vignette name="seal" mode="pop" delay={0.2} className="mx-auto mt-auto w-full max-w-[220px] pt-8" />
          </div>
          <div className="lg flex flex-col p-7" data-reveal style={{ "--d": 2 } as React.CSSProperties}>
            <h2 className="text-[26px] font-semibold text-ink-950">Timely reports</h2>
            <p className="mt-3 text-[16px] leading-relaxed text-ink-700">We pride ourselves in providing accurate appraisal reports on time, and will always try to work with you to meet your deadlines.</p>
            <Vignette name="clock" mode="pop" delay={0.35} className="mx-auto mt-auto w-full max-w-[220px] pt-8" />
          </div>
        </div>
      </section>

      {/* TEAM */}
      <section id="team" className="scroll-mt-28 py-16">
        <div className="container-x">
          <div className="flex flex-col-reverse items-start justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHead eyebrow="Value Trust" title="Our team" />
            <div data-reveal><AicBadge className="w-[260px] sm:w-[340px]" /></div>
          </div>
          <p className="mt-5 max-w-2xl text-[18px] leading-relaxed text-ink-800" data-reveal>Our appraisers are all good-standing members of the Appraisal Institute of Canada (AIC).</p>
          <ul className="mt-12 grid grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-6 sm:gap-y-14 lg:grid-cols-4">
            {team.map((m, i) => (
              <li key={m.slug} id={m.slug} data-reveal style={{ "--d": i } as React.CSSProperties}>
                <Link href={`/team/${m.slug}`} className="group block">
                  <div className="overflow-hidden rounded-[20px] bg-ink-100 shadow-[0_30px_60px_-30px_rgba(22,22,22,0.45)] sm:rounded-[28px]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={m.photo} alt={m.name} width={640} height={800} loading="lazy" className="aspect-[4/5] w-full object-cover transition duration-500 group-hover:scale-[1.03]" />
                  </div>
                  <h3 className="mt-3 text-[16px] leading-tight font-semibold text-ink-950 sm:mt-5 sm:text-[22px]">{m.name}{m.credentials && <span className="mt-1 block text-[12px] font-medium text-ink-700 sm:text-[15px]">{m.credentials}</span>}</h3>
                  <p className="mt-1 text-[12px] leading-snug text-accent-600 sm:text-[15px]">{m.title}</p>
                  <span className="mt-3 inline-flex items-center gap-1.5 text-[13px] font-semibold sm:mt-4 sm:text-[15px] text-ink-950 underline decoration-ink-950/25 underline-offset-4 group-hover:decoration-accent-500">View profile →</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand location="about_bottom" />
    </>
  );
}
