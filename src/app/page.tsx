import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  ClipboardCheck,
  Compass,
  HardHat,
  Landmark,
  ShieldCheck,
  Sofa,
  MapPin,
} from "lucide-react";
import {
  SERVICES,
  WHY_CHOOSE_US,
  WORK_PROCESS,
} from "@/data/content";
import { SITE } from "@/lib/site";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { ProjectsGallery } from "@/components/ProjectsGallery";
import { HomeLoanSection } from "@/components/HomeLoanSection";
import { CtaBanner } from "@/components/CtaBanner";

const SERVICE_ICONS = [Building2, Landmark, Compass, Sofa, ClipboardCheck];

export default function HomePage() {
  return (
    <>
      {/* 1. CINEMATIC FULL-WIDTH ARCHITECTURAL HERO WITH SUBTLE PARALLAX */}
      <section className="hero-parallax-wrapper relative overflow-x-clip overflow-y-clip bg-navy-dark text-white">
        <div className="absolute inset-0 overflow-hidden">
          <img
            src="/images/hero-development.jpg"
            alt="Twilight architectural visualization of a modern residential tower and luxury villa development in Bangalore"
            fetchPriority="high"
            decoding="sync"
            className="hero-parallax-media h-full w-full object-cover object-center lg:object-right"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#051936]/94 via-[#092b5b]/74 to-[#051936]/18"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#051936]/86 via-transparent to-[#051936]/22"
          />
        </div>

        <div className="relative mx-auto flex min-h-[min(86vh,780px)] max-w-7xl flex-col justify-between px-5 pt-16 pb-12 sm:px-8 sm:pt-24 sm:pb-14">
          <div className="max-w-3xl space-y-6 my-auto">
            <div className="hero-enter inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 backdrop-blur-sm">
              <span
                className="h-2 w-2 rounded-full bg-[#25D366]"
                aria-hidden="true"
              />
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white">
                {SITE.tagline} • {SITE.shortLocation}
              </span>
            </div>

            <h1 className="hero-enter-delay-1 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[4rem] leading-[1.05]">
              Building Tomorrow. Developing Excellence.
            </h1>

            <p className="hero-enter-delay-2 max-w-2xl text-base sm:text-lg lg:text-[1.15rem] text-white/88 leading-relaxed">
              From architectural planning and residential construction to
              complete property development, RR CONSTRUCTIONS &amp; DEVELOPERS
              transforms ideas into lasting structures.
            </p>

            <div className="hero-enter-delay-3 flex flex-col gap-3 pt-3 sm:flex-row sm:items-center">
              <Link
                href="/projects"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-white px-7 py-4 text-sm font-bold text-navy shadow-[0_12px_32px_rgba(0,0,0,0.28)] transition-all duration-200 hover:bg-surface hover:-translate-y-0.5 active:scale-[0.98]"
              >
                <span>Explore Our Projects</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={SITE.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-md bg-[#25D366] px-7 py-4 text-sm font-bold text-[#062112] shadow-[0_12px_32px_rgba(0,0,0,0.25)] transition-all duration-200 hover:bg-[#2be06f] hover:-translate-y-0.5 active:scale-[0.98]"
              >
                <WhatsAppIcon className="h-5 w-5" />
                <span>WhatsApp Enquiry</span>
              </a>
            </div>
          </div>

          {/* Core Capabilities Strip */}
          <div className="mt-14 grid gap-5 border-t border-white/20 pt-7 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: "Residential", value: "Houses, Villas & Apartments" },
              { label: "Development", value: "Land, Layouts & Infrastructure" },
              { label: "Architecture", value: "2D Plans, 3D Elevations & Interiors" },
              { label: "Execution", value: "Site Supervision & Management" },
            ].map((item) => (
              <div key={item.label} className="space-y-1">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/65">
                  {item.label}
                </p>
                <p className="text-sm sm:text-[15px] font-semibold text-white">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. EXECUTIVE COMPANY POSITIONING */}
      <section className="py-20 sm:py-28 bg-white">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6 reveal-on-scroll">
              <div className="relative">
                <div className="section-parallax-frame relative aspect-[4/3] overflow-hidden rounded-2xl bg-surface shadow-[0_24px_60px_rgba(9,43,91,0.14)]">
                  <img
                    src="/images/about-architecture.jpg"
                    alt="Contemporary residential architectural visualization in Bangalore (illustrative visual)"
                    loading="lazy"
                    decoding="async"
                    className="section-parallax-media h-full w-full object-cover"
                  />
                </div>
                <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-6 sm:-right-6 rounded-xl bg-navy px-6 py-5 text-white shadow-2xl max-w-[290px]">
                  <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/75">
                    <MapPin className="h-3.5 w-3.5 text-[#25D366]" />
                    <span>{SITE.shortLocation}</span>
                  </div>
                  <p className="mt-1.5 text-sm font-semibold leading-snug">
                    Architecture, construction, and property development shaped
                    around lasting urban quality.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6 reveal-on-scroll">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-navy">
                {SITE.name}
              </p>
              <h2 className="text-3xl font-bold tracking-tight text-navy sm:text-4xl lg:text-[2.65rem] leading-[1.12]">
                Shaping Residential &amp; Development Projects Across Bangalore
              </h2>
              <p className="text-base text-slate-brand leading-relaxed">
                Based in Horamavu, Bangalore,{" "}
                <strong className="text-navy">{SITE.name}</strong> approaches
                every brief—whether an independent duplex, a luxury villa, a
                multi-storey apartment building, or a broader property
                development—with architectural clarity, structural discipline,
                and coordinated project management.
              </p>
              <p className="text-base text-slate-brand leading-relaxed">
                Our goal is straightforward: thoughtful planning before work
                begins, reliable execution on site, and refined spaces designed
                to stand the test of time.
              </p>

              <div className="grid grid-cols-3 gap-4 border-y border-line py-5">
                {[
                  { word: "BUILD", sub: "Quality Execution" },
                  { word: "PLAN", sub: "Smart Architecture" },
                  { word: "GROW", sub: "Lasting Value" },
                ].map((pillar) => (
                  <div key={pillar.word}>
                    <p className="font-display text-lg sm:text-xl font-extrabold tracking-[0.06em] text-navy">
                      {pillar.word}
                    </p>
                    <p className="text-xs text-slate-brand mt-0.5">
                      {pillar.sub}
                    </p>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-3 pt-1">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 rounded-md bg-navy px-6 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-navy-light shadow-sm"
                >
                  <span>About Our Company</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 rounded-md border border-navy/30 px-6 py-3.5 text-sm font-semibold text-navy transition-colors hover:border-navy hover:bg-surface"
                >
                  <span>Explore Capabilities</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. EXPANDED 5-DIVISION SERVICES & CAPABILITIES */}
      <section className="py-20 sm:py-28 bg-surface border-y border-line/70">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between mb-12">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-navy">
                Our Divisions
              </p>
              <h2 className="text-3xl font-bold tracking-tight text-navy sm:text-4xl lg:text-[2.6rem] leading-[1.12]">
                Complete Construction &amp; Development Capabilities
              </h2>
              <p className="text-base text-slate-brand leading-relaxed">
                Integrated solutions spanning residential construction, real
                estate &amp; layout development, architectural design, interior
                execution, and project management.
              </p>
            </div>
            <Link
              href="/services"
              className="inline-flex shrink-0 items-center gap-2 self-start lg:self-auto text-sm font-bold text-navy underline underline-offset-4 decoration-navy/35 hover:decoration-navy"
            >
              <span>View Detailed Services</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-6">
            {SERVICES.map((service, idx) => {
              const Icon = SERVICE_ICONS[idx] ?? HardHat;
              const isWide = idx < 2;
              return (
                <article
                  key={service.id}
                  className={`group reveal-on-scroll flex flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-[0_4px_20px_rgba(9,43,91,0.04)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_44px_rgba(9,43,91,0.11)] ${
                    isWide ? "lg:col-span-3" : "lg:col-span-2"
                  }`}
                >
                  <div
                    className={`relative overflow-hidden bg-surface ${
                      isWide ? "aspect-[16/10]" : "aspect-[4/3]"
                    }`}
                  >
                    <img
                      src={service.image}
                      alt={service.imageAlt}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <span className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-md bg-white/95 backdrop-blur-sm px-3 py-1.5 text-xs font-bold tracking-[0.14em] text-navy shadow-sm">
                      <Icon className="h-3.5 w-3.5" />
                      <span>{service.number}</span>
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-brand">
                      {service.tagline}
                    </p>
                    <h3 className="mt-1.5 text-xl sm:text-[1.35rem] font-bold text-navy leading-snug">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-slate-brand leading-relaxed">
                      {service.shortDescription}
                    </p>

                    <ul
                      className={`mt-5 gap-x-4 gap-y-2 border-t border-line/80 pt-5 flex-1 ${
                        isWide ? "grid sm:grid-cols-2" : "space-y-2"
                      }`}
                    >
                      {service.highlights
                        .slice(0, isWide ? 6 : 4)
                        .map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-sm text-[#2c313a]"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1.5 w-1.5 rounded-full bg-navy shrink-0"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                    </ul>

                    <div className="mt-6 pt-2">
                      <Link
                        href={`/services#${service.slug}`}
                        className="inline-flex items-center gap-2 text-sm font-bold text-navy transition-colors group-hover:text-navy-light"
                      >
                        <span>Explore Division</span>
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. PROJECT PORTFOLIO SHOWCASE */}
      <div className="py-20 sm:py-28 bg-white">
        <ProjectsGallery showViewAllLink featuredOnly />
      </div>

      {/* 5. WHY CHOOSE US (7 REQUESTED PILLARS, ZERO INVENTED CLAIMS) */}
      <section className="py-20 sm:py-28 bg-surface border-y border-line/70 bg-arch-grid-light">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-4 space-y-4 lg:sticky lg:top-32">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-navy text-white shadow-sm">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-navy">
                Why Choose Us
              </p>
              <h2 className="text-3xl font-bold tracking-tight text-navy sm:text-4xl leading-[1.12]">
                Built Around Precision, Reliability &amp; Accountability
              </h2>
              <p className="text-sm sm:text-base text-slate-brand leading-relaxed">
                Every residence, layout, or commercial build deserves steady
                planning, transparent coordination, and uncompromising attention
                to detail from concept through handover.
              </p>
            </div>

            <div className="lg:col-span-8 grid gap-5 sm:grid-cols-2">
              {WHY_CHOOSE_US.map((reason, idx) => (
                <div
                  key={reason.number}
                  className={`reveal-on-scroll rounded-2xl border border-line bg-white p-6 sm:p-7 shadow-[0_2px_14px_rgba(9,43,91,0.04)] transition-all duration-200 hover:border-navy/35 hover:shadow-[0_14px_34px_rgba(9,43,91,0.08)] ${
                    idx === WHY_CHOOSE_US.length - 1 ? "sm:col-span-2" : ""
                  }`}
                >
                  <span className="font-display text-xs font-extrabold tracking-[0.2em] text-navy/60">
                    {reason.number}
                  </span>
                  <h3 className="mt-2.5 text-lg font-bold text-navy">
                    {reason.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-brand leading-relaxed">
                    {reason.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. DEVELOPMENT & EXECUTION WORKFLOW */}
      <section className="py-20 sm:py-28 bg-white">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl space-y-3 mb-14">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-navy">
              Our Process
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-navy sm:text-4xl leading-[1.12]">
              A Structured Path From Concept to Completion
            </h2>
            <p className="text-base text-slate-brand leading-relaxed">
              Clear phases align design decisions, structural execution,
              finishing standards, and stakeholder progress reviews.
            </p>
          </div>

          <ol className="grid gap-6 md:grid-cols-2 lg:grid-cols-5">
            {WORK_PROCESS.map((item) => (
              <li
                key={item.step}
                className="reveal-on-scroll relative flex flex-col justify-between rounded-xl border border-line bg-surface/50 p-6 transition-all duration-200 hover:bg-white hover:border-navy/40 hover:shadow-[0_12px_30px_rgba(9,43,91,0.07)]"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-display text-2xl font-extrabold text-navy">
                      {item.step}
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-px flex-1 ml-4 bg-line"
                    />
                  </div>
                  <h3 className="text-base font-bold text-navy leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-brand leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 7. HOME LOAN & PROPERTY FINANCING SERVICES */}
      <HomeLoanSection />

      {/* 8. FINAL ENQUIRY CTA */}
      <CtaBanner
        title="Ready to Plan Your Next Construction or Development Project?"
        description="Connect with RR CONSTRUCTIONS & DEVELOPERS in Horamavu, Bangalore on WhatsApp to discuss residential construction, architectural planning, property development, or interiors."
      />
    </>
  );
}
