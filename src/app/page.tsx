import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Check,
  Compass,
  HardHat,
  Sofa,
  ShieldCheck,
  Quote,
  MapPin,
} from "lucide-react";
import {
  SERVICES,
  TESTIMONIALS,
  WHY_CHOOSE_US,
  WORK_PROCESS,
} from "@/data/content";
import { SITE } from "@/lib/site";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { ProjectsGallery } from "@/components/ProjectsGallery";
import { CtaBanner } from "@/components/CtaBanner";

const SERVICE_ICONS = [Compass, HardHat, Sofa];

export default function HomePage() {
  return (
    <>
      {/* 1. PREMIUM ARCHITECTURAL HERO */}
      <section className="relative overflow-hidden bg-navy-dark text-white">
        <div className="absolute inset-0">
          <Image
            src="/images/hero-architecture.jpg"
            alt="Luxury modern independent residential villa in Bangalore at twilight"
            fill
            priority
            fetchPriority="high"
            sizes="100vw"
            className="object-cover object-center lg:object-right"
          />
          {/* Deep architectural navy gradient scrim for crisp left-aligned typography */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#061e40]/92 via-[#092b5b]/72 to-[#061e40]/20"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#061e40]/80 via-transparent to-[#061e40]/25"
          />
        </div>

        <div className="relative mx-auto flex min-h-[min(86vh,760px)] max-w-7xl flex-col justify-between px-5 pt-16 pb-12 sm:px-8 sm:pt-24 sm:pb-14">
          <div className="max-w-2xl space-y-6 my-auto">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 backdrop-blur-sm">
              <span className="h-2 w-2 rounded-full bg-[#25D366]" aria-hidden="true" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white">
                {SITE.tagline} • {SITE.shortLocation}
              </span>
            </div>

            <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.75rem] leading-[1.06]">
              Building Your Dreams, Creating Your Future.
            </h1>

            <p className="max-w-xl text-base sm:text-lg text-white/85 leading-relaxed">
              Thoughtful architectural house planning, dependable residential
              construction, and refined modern interiors — crafted with precision
              for families across Horamavu and Bangalore.
            </p>

            <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
              <a
                href={SITE.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-md bg-[#25D366] px-7 py-4 text-sm font-bold text-[#062112] shadow-[0_10px_28px_rgba(0,0,0,0.28)] transition-all duration-200 hover:bg-[#2be06f] hover:-translate-y-0.5 active:scale-[0.98]"
              >
                <WhatsAppIcon className="h-5 w-5" />
                <span>WhatsApp Enquiry</span>
              </a>
              <Link
                href="/projects"
                className="inline-flex items-center justify-center gap-2 rounded-md border border-white/35 bg-white/10 px-6 py-4 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-200 hover:bg-white/20 hover:border-white/60"
              >
                <span>View Projects</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Architectural Pillar Strip */}
          <div className="mt-12 grid gap-4 border-t border-white/20 pt-7 sm:grid-cols-3">
            {[
              { label: "01 — Plan", value: "2D Floor Plans & 3D Elevation" },
              { label: "02 — Build", value: "End-to-End House Construction" },
              { label: "03 — Grow", value: "Complete Modern Home Interiors" },
            ].map((item) => (
              <div key={item.label} className="space-y-1">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/65">
                  {item.label}
                </p>
                <p className="text-sm sm:text-base font-semibold text-white">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. STUDIO INTRODUCTION / ABOUT PREVIEW */}
      <section className="py-20 sm:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6 reveal-on-scroll">
              <div className="relative">
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-surface shadow-[0_20px_50px_rgba(9,43,91,0.12)]">
                  <Image
                    src="/images/about-architecture.jpg"
                    alt="Completed modern independent residence in Bangalore with crisp concrete and wood louvers"
                    fill
                    loading="lazy"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-6 sm:-right-6 rounded-xl bg-navy px-6 py-5 text-white shadow-xl max-w-[260px]">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-white/75">
                    <MapPin className="h-3.5 w-3.5 text-[#25D366]" />
                    <span>{SITE.shortLocation}</span>
                  </div>
                  <p className="mt-1.5 text-sm font-semibold leading-snug">
                    Serving homeowners across Horamavu &amp; Bangalore with
                    clarity and craftsmanship.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6 reveal-on-scroll">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-navy">
                About Our Practice
              </p>
              <h2 className="text-3xl font-bold tracking-tight text-navy sm:text-4xl leading-[1.15]">
                Precision Planning. Dependable Construction. Lasting Homes.
              </h2>
              <p className="text-base text-slate-brand leading-relaxed">
                At <strong className="text-navy">{SITE.name}</strong>, we bring
                architectural thinking, disciplined engineering, and interior
                refinement together under one roof. Every home we design and
                build in Bangalore is shaped around practical family living,
                natural light, and enduring structural quality.
              </p>

              <ul className="grid gap-3 pt-1 sm:grid-cols-2">
                {[
                  "Modern Bangalore-style elevations",
                  "Clear 2D & 3D planning approval",
                  "Quality-checked materials & curing",
                  "Turnkey interior finishing solutions",
                ].map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm font-medium text-navy"
                  >
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-navy/8 text-navy">
                      <Check className="h-3 w-3 stroke-[2.5]" />
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-3">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 rounded-md border border-navy px-6 py-3 text-sm font-semibold text-navy transition-all duration-200 hover:bg-navy hover:text-white"
                >
                  <span>Discover About Us</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. OUR SERVICES */}
      <section className="py-20 sm:py-24 bg-surface border-y border-line/70">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between mb-12">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-navy">
                Our Services
              </p>
              <h2 className="text-3xl font-bold tracking-tight text-navy sm:text-4xl">
                Comprehensive Residential Solutions
              </h2>
              <p className="text-base text-slate-brand leading-relaxed">
                From the first floor-plan sketch to final modular kitchen
                handover, we manage every stage with architectural discipline.
              </p>
            </div>
            <Link
              href="/services"
              className="inline-flex shrink-0 items-center gap-2 self-start lg:self-auto text-sm font-semibold text-navy underline underline-offset-4 decoration-navy/30 hover:decoration-navy"
            >
              <span>View All Services</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-8 lg:grid-cols-3">
            {SERVICES.map((service, idx) => {
              const Icon = SERVICE_ICONS[idx] ?? Compass;
              return (
                <article
                  key={service.id}
                  className="group reveal-on-scroll flex flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-[0_4px_20px_rgba(9,43,91,0.04)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(9,43,91,0.1)]"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-surface">
                    <Image
                      src={service.image}
                      alt={service.imageAlt}
                      fill
                      loading="lazy"
                      sizes="(max-width: 1024px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                    <span className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-md bg-white/95 px-3 py-1.5 text-xs font-bold tracking-[0.14em] text-navy shadow-sm">
                      <Icon className="h-3.5 w-3.5" />
                      <span>{service.number}</span>
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    <h3 className="text-xl font-bold text-navy">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-slate-brand leading-relaxed">
                      {service.shortDescription}
                    </p>

                    <ul className="mt-5 space-y-2 border-t border-line/80 pt-5 flex-1">
                      {service.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2.5 text-sm text-[#2c313a]"
                        >
                          <span
                            aria-hidden="true"
                            className="h-1.5 w-1.5 rounded-full bg-navy shrink-0"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 pt-2">
                      <Link
                        href={`/services#${service.slug}`}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-navy transition-colors group-hover:text-navy-light"
                      >
                        <span>Explore Details</span>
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

      {/* 4. WHY CHOOSE US */}
      <section className="py-20 sm:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-4 space-y-4 lg:sticky lg:top-28">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-navy/8 text-navy">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-navy">
                Why Choose Us
              </p>
              <h2 className="text-3xl font-bold tracking-tight text-navy sm:text-4xl leading-[1.15]">
                Built on Trust, Clarity &amp; Engineering Discipline
              </h2>
              <p className="text-sm sm:text-base text-slate-brand leading-relaxed">
                Building a home is a once-in-a-lifetime investment. We focus on
                transparent communication, proper site supervision, and enduring
                materials so your home stands strong for generations.
              </p>
            </div>

            <div className="lg:col-span-8 grid gap-5 sm:grid-cols-2">
              {WHY_CHOOSE_US.map((reason) => (
                <div
                  key={reason.number}
                  className="reveal-on-scroll rounded-xl border border-line bg-surface/60 p-6 sm:p-7 transition-colors hover:bg-white hover:border-navy/30 hover:shadow-[0_10px_28px_rgba(9,43,91,0.06)]"
                >
                  <span className="font-display text-xs font-extrabold tracking-[0.18em] text-navy/60">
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

      {/* 5. FEATURED PROJECTS GALLERY */}
      <div className="py-20 sm:py-24 bg-surface border-y border-line/70">
        <ProjectsGallery showViewAllLink />
      </div>

      {/* 6. OUR WORK PROCESS */}
      <section className="py-20 sm:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl space-y-3 mb-14">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-navy">
              Our Work Process
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-navy sm:text-4xl">
              From First Conversation to Key Handover
            </h2>
            <p className="text-base text-slate-brand leading-relaxed">
              A structured five-stage workflow keeps your design, construction,
              and interiors predictable, coordinated, and stress-free.
            </p>
          </div>

          <ol className="grid gap-6 md:grid-cols-2 lg:grid-cols-5">
            {WORK_PROCESS.map((item) => (
              <li
                key={item.step}
                className="reveal-on-scroll relative flex flex-col justify-between rounded-xl border border-line bg-white p-6 transition-all duration-200 hover:border-navy/40 hover:shadow-[0_10px_28px_rgba(9,43,91,0.06)]"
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

      {/* 7. CUSTOMER TESTIMONIALS */}
      <section className="py-20 sm:py-24 bg-surface border-t border-line/70 bg-arch-grid-light">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl space-y-3 mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-navy">
              Client Voices
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-navy sm:text-4xl">
              What Homeowners Appreciate Most
            </h2>
            <p className="text-base text-slate-brand leading-relaxed">
              Every project is built on clear communication, thoughtful space
              planning, and finish quality families enjoy every day.
            </p>
          </div>

          <div className="grid gap-7 md:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <figure
                key={t.name}
                className="reveal-on-scroll flex flex-col justify-between rounded-2xl border border-line bg-white p-7 shadow-[0_4px_20px_rgba(9,43,91,0.04)]"
              >
                <div className="space-y-4">
                  <Quote
                    className="h-7 w-7 text-navy/20"
                    aria-hidden="true"
                  />
                  <blockquote className="text-sm sm:text-[15px] leading-relaxed text-[#2c313a]">
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>
                </div>

                <figcaption className="mt-6 border-t border-line/80 pt-4">
                  <p className="text-sm font-bold text-navy">{t.name}</p>
                  <p className="text-xs text-slate-brand mt-0.5">
                    {t.project} • {t.location}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 8. STRONG FINAL ENQUIRY CTA */}
      <CtaBanner />
    </>
  );
}
