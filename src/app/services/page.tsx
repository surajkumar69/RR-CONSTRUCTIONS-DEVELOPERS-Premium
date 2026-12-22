import type { Metadata } from "next";
import { ArrowUpRight, Check, Info } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { CtaBanner } from "@/components/CtaBanner";
import { SERVICES } from "@/data/content";
import { buildWhatsAppEnquiryUrl } from "@/lib/site";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

export const metadata: Metadata = {
  title: "Services & Capabilities",
  description:
    "Explore residential construction, real estate & property development, architectural design & planning, interior design, and project management services in Bangalore.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Services & Capabilities"
        title="End-to-End Construction, Development & Architectural Solutions"
        description="Five integrated divisions structured to take projects from early land and design planning through civil construction, interiors, and final handover across Bangalore."
        currentPage="Services"
      />

      {/* Quick Anchor Jump Bar */}
      <nav
        aria-label="Service Divisions"
        className="sticky top-[74px] sm:top-[84px] lg:top-[96px] z-30 border-b border-line bg-white/95 backdrop-blur-md"
      >
        <div className="mx-auto flex max-w-7xl items-center gap-2 overflow-x-auto px-5 py-3 sm:px-8">
          {SERVICES.map((service) => (
            <a
              key={service.id}
              href={`#${service.slug}`}
              className="shrink-0 rounded-md border border-line bg-surface/70 px-3.5 py-2 text-xs font-semibold text-navy transition-colors hover:border-navy hover:bg-navy hover:text-white"
            >
              {service.number}. {service.title}
            </a>
          ))}
        </div>
      </nav>

      {/* Client Scope Confirmation Note */}
      <div className="bg-surface/60 border-b border-line">
        <div className="mx-auto max-w-7xl px-5 py-4 sm:px-8">
          <div className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-brand">
            <Info className="h-4 w-4 mt-0.5 shrink-0 text-navy" />
            <p>
              <strong className="font-semibold text-navy">
                Project Scope Note:
              </strong>{" "}
              Final service offerings, structural specifications, deliverables,
              and project timelines are confirmed directly with clients based on
              site requirements and approved project agreements.
            </p>
          </div>
        </div>
      </div>

      {/* Detailed Division Sections */}
      <div className="divide-y divide-line">
        {SERVICES.map((service, index) => {
          const isReversed = index % 2 === 1;
          return (
            <section
              key={service.id}
              id={service.slug}
              className={`scroll-mt-40 py-20 sm:py-24 ${
                isReversed ? "bg-surface/65" : "bg-white"
              }`}
            >
              <div className="mx-auto max-w-7xl px-5 sm:px-8">
                <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
                  {/* Image */}
                  <div
                    className={`lg:col-span-6 ${
                      isReversed ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <div className="overflow-hidden rounded-2xl border border-line bg-surface shadow-[0_20px_52px_rgba(9,43,91,0.12)]">
                      <img
                        src={service.image}
                        alt={service.imageAlt}
                        loading={index === 0 ? "eager" : "lazy"}
                        decoding="async"
                        className="aspect-[4/3] w-full object-cover"
                      />
                    </div>
                  </div>

                  {/* Copy */}
                  <div
                    className={`lg:col-span-6 space-y-6 ${
                      isReversed ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <div className="inline-flex items-center gap-3">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-navy text-xs font-extrabold tracking-wider text-white">
                        {service.number}
                      </span>
                      <span className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-brand">
                        {service.tagline}
                      </span>
                    </div>

                    <h2 className="text-3xl font-bold tracking-tight text-navy sm:text-4xl">
                      {service.title}
                    </h2>

                    <p className="text-base text-slate-brand leading-relaxed">
                      {service.fullDescription}
                    </p>

                    {/* Complete Capabilities Checklist */}
                    <div className="grid gap-2.5 sm:grid-cols-2 pt-1">
                      {service.highlights.map((highlight) => (
                        <div
                          key={highlight}
                          className="flex items-start gap-2.5 rounded-lg border border-line bg-white px-3.5 py-3 text-sm font-semibold text-navy"
                        >
                          <Check className="h-4 w-4 mt-0.5 text-navy shrink-0 stroke-[2.5]" />
                          <span>{highlight}</span>
                        </div>
                      ))}
                    </div>

                    {/* Key Deliverables */}
                    <div className="space-y-3 pt-2">
                      <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-brand">
                        Typical Scope Direction
                      </h3>
                      <ul className="space-y-2">
                        {service.deliverables.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-sm text-[#2c313a]"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1.5 w-1.5 rounded-full bg-navy shrink-0"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-3">
                      <a
                        href={buildWhatsAppEnquiryUrl(
                          `Hello, I would like to enquire about ${service.title} in Bangalore.`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2.5 rounded-md bg-navy px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-navy-light hover:shadow-md"
                      >
                        <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
                        <span>Enquire for {service.title}</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      <CtaBanner
        title="Discuss Your Residential or Development Requirement"
        description="Message us on WhatsApp with your site location, plot size, or project brief and we will respond promptly."
      />
    </>
  );
}
