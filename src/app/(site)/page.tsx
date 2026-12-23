import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import { whatWeDo } from "@/lib/services";
import { team } from "@/lib/team";
import { Testimonials } from "@/components/Testimonials";
import { QuoteForm } from "@/components/QuoteForm";
import { CoverageMap } from "@/components/CoverageMap";
import { LenderMarquee } from "@/components/Lenders";
import {
  AicBadge,
  CtaBand,
  HeroCtas,
  HeroVisual,
  Process,
  SectionHead,
  TrustStrip,
  TurnaroundBand,
  WhatWeDo,
  WhyUs,
} from "@/components/Sections";

export const metadata: Metadata = {
  title: { absolute: "Value Trust Appraisals Inc. | Real Estate Appraisers, Toronto & Southern Ontario" },
  description:
    "Appraisal reports for residential, multi-residential, commercial, industrial, farm and institutional properties across the GTHA and Southern Ontario. CUSPAP-compliant, led by an AACI-designated appraiser. Call (647) 783-8979.",
  alternates: { canonical: "/" },
};

export const revalidate = 3600;

export default function HomePage() {
  return (
    <>
      {/* FRONT COVER: a dark, full-bleed cover that runs up under the header, with the facts strip straddling its lower edge */}
      <div className="dark-cover relative">
        <section className="dark-glow -mt-[84px] pt-[84px] pb-24 sm:-mt-[96px] sm:pt-[96px] lg:pb-28">
          <div className="container-x grid items-center gap-12 pt-12 sm:pt-16 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <h1 className="animate-fade-up text-[38px] leading-[1.08] font-semibold text-paper [animation-delay:60ms] sm:text-[48px] lg:text-[42px] xl:text-[54px] 2xl:text-[68px]">
                Real estate appraisals<br className="hidden lg:block" /> &amp; advisory services
              </h1>
              <p className="mt-6 max-w-xl animate-fade-up text-[18px] leading-relaxed text-white/75 [animation-delay:120ms] sm:text-[20px]">
                We provide appraisal reports for residential, multi-residential, commercial, industrial, farm, and institutional properties for a variety of use cases.
              </p>
              <div className="animate-fade-up [animation-delay:180ms]"><HeroCtas location="hero" dark /></div>
            </div>
            <div className="animate-fade-up [animation-delay:200ms] lg:col-span-5">
              <HeroVisual />
            </div>
          </div>
        </section>
        <div className="relative z-10 -mt-14 sm:-mt-16"><TrustStrip /></div>
      </div>

      {/* TURNAROUND TIMES */}
      <section className="py-20 sm:py-24">
        <div className="container-x"><TurnaroundBand /></div>
      </section>

      {/* WHAT WE DO */}
      <section className="py-20 sm:py-24" id="services">
        <div className="container-x">
          <div className="mx-auto max-w-3xl text-center" data-reveal>
            <h2 className="text-[34px] leading-[1.1] font-semibold text-ink-950 sm:text-[46px]">What we do</h2>
            <p className="mt-5 text-[18px] leading-relaxed text-ink-700">
              We provide appraisal reports for residential, multi-residential, commercial, industrial, farm, and institutional properties for a variety of use cases.
            </p>
          </div>
          <div className="mt-14"><WhatWeDo items={whatWeDo} /></div>
          <div className="mt-14 text-center" data-reveal>
            <Link href="/services" className="btn-primary">All services</Link>
          </div>
        </div>
      </section>

      {/* LENDERS AND AMCs */}
      <section className="py-20 sm:py-24">
        <div className="container-x">
          <SectionHead eyebrow="Our Clients" title={<>Lenders and AMCs<br />we work with</>} />
          <div className="mt-10" data-reveal><LenderMarquee /></div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="py-20 sm:py-24">
        <div className="container-x">
          <SectionHead eyebrow="How it works" title="Four simple steps" />
          <div className="mt-12"><Process /></div>
        </div>
      </section>

      {/* WHY US + FORM */}
      <section className="dark-glow py-20 sm:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7">
            <SectionHead dark eyebrow="Inside every report" title="Independent. Reliable. CUSPAP-compliant." />
            <div className="lg-dark mt-10 p-4 sm:p-6" data-reveal><WhyUs /></div>
          </div>
          <div className="lg:sticky lg:top-28 lg:col-span-5" id="quote" data-reveal>
            <QuoteForm location="home_why" />
          </div>
        </div>
      </section>

      {/* COVERAGE */}
      <section className="py-20 sm:py-24">
        <div className="container-x">
          <SectionHead eyebrow="Coverage" title="GTHA, Niagara & Simcoe" sub={site.coverageNote} />
          <div className="mt-10" data-reveal><CoverageMap /></div>
        </div>
      </section>

      {/* TEAM */}
      <section className="py-20 sm:py-24">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHead eyebrow="Value Trust" title="Our team" />
            <Link href="/about#team" className="link-arrow" data-reveal>Meet the team →</Link>
          </div>
          <div className="mt-6 flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:justify-between" data-reveal>
            <p className="max-w-2xl text-[18px] leading-relaxed text-ink-800">Our appraisers are all good-standing members of the Appraisal Institute of Canada (AIC).</p>
            <AicBadge className="w-[260px] sm:w-[320px]" />
          </div>
          <ul className="mt-10 grid grid-cols-2 gap-x-3 gap-y-6 sm:gap-6 lg:grid-cols-4">
            {team.map((m, i) => (
              <li key={m.slug} data-reveal style={{ "--d": i } as React.CSSProperties}>
                <Link href={`/team/${m.slug}`} className="group block">
                  <div className="relative overflow-hidden rounded-[28px] bg-ink-100 shadow-[0_30px_60px_-30px_rgba(22,22,22,0.45)]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={m.photo} alt={m.name} width={640} height={800} loading="lazy" className="aspect-[4/5] w-full object-cover transition duration-700 group-hover:scale-[1.04]" />
                    <div className="lg absolute inset-x-3 bottom-3 px-4 py-3 max-sm:!hidden">
                      <p className="text-[18px] leading-tight font-semibold text-ink-950">{m.name}{m.credentials && <span className="block text-[13px] font-medium text-ink-700">{m.credentials}</span>}</p>
                      <p className="mt-0.5 text-[13px] text-accent-600">{m.title}</p>
                    </div>
                  </div>
                  {/* Phones: two narrow cards side by side, so the name sits under the photo instead of over the face. */}
                  <div className="mt-3 sm:hidden">
                    <p className="text-[15px] leading-tight font-semibold text-ink-950">{m.name}</p>
                    {m.credentials && <p className="mt-0.5 text-[12px] text-ink-700">{m.credentials}</p>}
                    <p className="mt-0.5 text-[12px] leading-snug text-accent-600">{m.title}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* GOOGLE REVIEWS */}
      <Testimonials fallback />

      <CtaBand location="home_bottom" />
    </>
  );
}
