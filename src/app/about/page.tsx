import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Compass,
  Hammer,
  TrendingUp,
} from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { CtaBanner } from "@/components/CtaBanner";
import { WHY_CHOOSE_US } from "@/data/content";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about RR CONSTRUCTIONS & DEVELOPERS — focused on residential & commercial construction, property development, architectural planning, and project management in Bangalore.",
};

const PILLARS = [
  {
    icon: Hammer,
    title: "Build",
    description:
      "Disciplined civil execution, solid structural frameworks, and coordinated finishing standards built for enduring performance across residential and development projects.",
  },
  {
    icon: Compass,
    title: "Plan",
    description:
      "Thoughtful architectural concepts, efficient floor plans, realistic 3D elevations, and organized project scheduling before site execution begins.",
  },
  {
    icon: TrendingUp,
    title: "Grow",
    description:
      "Shaping properties, layouts, residences, and interior spaces designed around lasting utility, visual permanence, and long-term stakeholder value.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow={`About Us • ${SITE.tagline}`}
        title="Architecture, Construction & Property Development With Purpose"
        description="RR CONSTRUCTIONS & DEVELOPERS serves Horamavu and Bangalore with disciplined planning, reliable construction execution, and a customer-focused development approach."
        currentPage="About Us"
      />

      {/* Company Introduction */}
      <section className="py-20 sm:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6 space-y-6">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-navy">
                Our Positioning
              </p>
              <h2 className="text-3xl font-bold tracking-tight text-navy sm:text-4xl leading-[1.14]">
                From Individual Homes to Full Property Developments
              </h2>
              <p className="text-base text-slate-brand leading-relaxed">
                Based in <strong className="text-navy">{SITE.location}</strong>,{" "}
                <strong className="text-navy">{SITE.name}</strong> brings together
                residential construction, real estate &amp; layout development,
                architectural planning, interior design, and structured project
                management under a unified brand standard.
              </p>
              <p className="text-base text-slate-brand leading-relaxed">
                Whether collaborating with homeowners planning a custom duplex
                or stakeholders shaping multi-storey buildings and residential
                developments, we prioritize clear drawings, honest scope
                communication, quality monitoring, and lasting execution across
                every stage.
              </p>

              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 rounded-md bg-navy px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-navy-light"
                >
                  <span>Explore Our Services</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-2 rounded-md border border-navy/30 px-6 py-3.5 text-sm font-semibold text-navy transition hover:border-navy hover:bg-surface"
                >
                  <span>View Portfolio</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-line bg-surface shadow-[0_22px_54px_rgba(9,43,91,0.12)]">
                <img
                  src="/images/service-project-management.jpg"
                  alt="Civil engineers reviewing architectural drawings on site in Bangalore (illustrative visual)"
                  fetchPriority="high"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BUILD • PLAN • GROW */}
      <section className="py-20 sm:py-24 bg-surface border-y border-line/70">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl space-y-3 mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-navy">
              Guiding Philosophy
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-navy sm:text-4xl">
              {SITE.tagline}
            </h2>
            <p className="text-base text-slate-brand leading-relaxed">
              Every engagement follows three principles centered on clarity,
              durability, and enduring design quality.
            </p>
          </div>

          <div className="grid gap-7 md:grid-cols-3">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="rounded-2xl border border-line bg-white p-8 shadow-[0_4px_20px_rgba(9,43,91,0.04)] space-y-4"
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

      {/* 7 Why Choose Us Standards */}
      <section className="py-20 sm:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl space-y-3 mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-navy">
              Why Choose Us
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-navy sm:text-4xl">
              Standards Behind Every Project
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_US.map((item, idx) => (
              <div
                key={item.number}
                className={`rounded-xl border border-line bg-surface/55 p-6 space-y-2.5 ${
                  idx === WHY_CHOOSE_US.length - 1 ? "lg:col-span-3 sm:col-span-2" : ""
                }`}
              >
                <span className="text-xs font-extrabold tracking-[0.18em] text-navy/60">
                  {item.number}
                </span>
                <h3 className="text-lg font-bold text-navy">{item.title}</h3>
                <p className="text-sm text-slate-brand leading-relaxed max-w-3xl">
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
