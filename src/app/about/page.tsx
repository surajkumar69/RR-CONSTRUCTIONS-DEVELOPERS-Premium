import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Compass, Hammer, TrendingUp } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { CtaBanner } from "@/components/CtaBanner";
import { WHY_CHOOSE_US } from "@/data/content";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about RR CONSTRUCTIONS & DEVELOPERS — a residential construction, architectural planning, and interior design company serving Horamavu and Bangalore.",
};

const PILLARS = [
  {
    icon: Hammer,
    title: "Build",
    description:
      "Solid structural engineering, disciplined site supervision, and dependable materials executed cleanly from foundation to final finish.",
  },
  {
    icon: Compass,
    title: "Plan",
    description:
      "Thoughtful 2D residential layouts and realistic 3D elevations tailored to Bangalore plot dimensions, natural light, and daily family flow.",
  },
  {
    icon: TrendingUp,
    title: "Grow",
    description:
      "Creating modern homes and interiors that enhance long-term comfort, architectural appeal, and lasting property value.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow={`About Us • ${SITE.tagline}`}
        title="Committed to Quality Construction & Thoughtful Modern Design"
        description="RR CONSTRUCTIONS & DEVELOPERS is a residential construction and development company based in Horamavu, Bangalore, dedicated to turning homeowner visions into enduring, well-crafted living spaces."
        currentPage="About Us"
      />

      {/* Main Story */}
      <section className="py-20 sm:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6 space-y-6">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-navy">
                Our Story &amp; Commitment
              </p>
              <h2 className="text-3xl font-bold tracking-tight text-navy sm:text-4xl leading-[1.15]">
                A Dependable Partner for Every Stage of Your Home
              </h2>
              <p className="text-base text-slate-brand leading-relaxed">
                Headquartered in <strong className="text-navy">Horamavu, Bangalore</strong>,{" "}
                <strong className="text-navy">{SITE.name}</strong> serves families and
                property owners looking for a reliable, well-organized team to
                handle house design, planning, construction, and interior design.
              </p>
              <p className="text-base text-slate-brand leading-relaxed">
                We understand that building a home requires trust, clear
                communication, and technical care at every step. That is why we
                focus on disciplined structural work, honest specifications,
                practical Indian residential layouts, and contemporary finishes
                that look sharp on day one and perform reliably for decades.
              </p>

              <div className="grid gap-3 pt-2 sm:grid-cols-2">
                {[
                  "Quality-first material standards",
                  "Clear planning & design workflow",
                  "Modern Indian residential aesthetics",
                  "Customer-focused project delivery",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2.5 text-sm font-medium text-navy"
                  >
                    <CheckCircle2 className="h-4 w-4 text-navy shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-surface shadow-[0_20px_50px_rgba(9,43,91,0.12)]">
                <Image
                  src="/images/about-architecture.jpg"
                  alt="Modern residential house elevation crafted in Bangalore"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BUILD • PLAN • GROW Pillars */}
      <section className="py-20 sm:py-24 bg-surface border-y border-line/70">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl space-y-3 mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-navy">
              Brand Philosophy
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-navy sm:text-4xl">
              {SITE.tagline}
            </h2>
            <p className="text-base text-slate-brand leading-relaxed">
              Three guiding principles define how we approach every plot,
              elevation, structure, and interior room we deliver.
            </p>
          </div>

          <div className="grid gap-7 md:grid-cols-3">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="rounded-2xl border border-line bg-white p-8 shadow-[0_4px_18px_rgba(9,43,91,0.04)] space-y-4"
                >
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-navy text-white">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-xl font-bold text-navy uppercase tracking-wide">
                    {pillar.title}
                  </h3>
                  <p className="text-sm sm:text-[15px] text-slate-brand leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Strengths Grid */}
      <section className="py-20 sm:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between mb-12">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-navy">
                Our Standards
              </p>
              <h2 className="text-3xl font-bold tracking-tight text-navy sm:text-4xl">
                How We Deliver Peace of Mind
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-navy underline underline-offset-4 decoration-navy/30 hover:decoration-navy"
            >
              <span>Explore Our Services</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_US.map((item) => (
              <div
                key={item.number}
                className="rounded-xl border border-line bg-surface/50 p-6 space-y-2.5"
              >
                <span className="text-xs font-extrabold tracking-[0.18em] text-navy/60">
                  {item.number}
                </span>
                <h3 className="text-lg font-bold text-navy">{item.title}</h3>
                <p className="text-sm text-slate-brand leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
