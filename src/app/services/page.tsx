import type { Metadata } from "next";
import Image from "next/image";
import { Check, ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { CtaBanner } from "@/components/CtaBanner";
import { SERVICES } from "@/data/content";
import { buildWhatsAppEnquiryUrl } from "@/lib/site";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

export const metadata: Metadata = {
  title: "Our Services",
  description:
    "House design & planning, 2D/3D plans, residential house construction, and complete modern interior design services in Horamavu, Bangalore.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our Services"
        title="Integrated Planning, Construction & Interior Design"
        description="Complete residential solutions under one roof — tailored for modern independent houses, duplex homes, and boutique residential buildings across Bangalore."
        currentPage="Services"
      />

      <div className="divide-y divide-line">
        {SERVICES.map((service, index) => {
          const isReversed = index % 2 === 1;
          return (
            <section
              key={service.id}
              id={service.slug}
              className={`scroll-mt-24 py-20 sm:py-24 ${
                isReversed ? "bg-surface/70" : "bg-white"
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
                    <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-surface shadow-[0_18px_48px_rgba(9,43,91,0.12)]">
                      <Image
                        src={service.image}
                        alt={service.imageAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        priority={index === 0}
                        className="object-cover"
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
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-navy text-xs font-extrabold tracking-wider text-white">
                        {service.number}
                      </span>
                      <span className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-brand">
                        Core Service
                      </span>
                    </div>

                    <h2 className="text-3xl font-bold tracking-tight text-navy sm:text-4xl">
                      {service.title}
                    </h2>

                    <p className="text-base text-slate-brand leading-relaxed">
                      {service.fullDescription}
                    </p>

                    {/* Primary Highlights */}
                    <div className="grid gap-3 sm:grid-cols-2 pt-1">
                      {service.highlights.map((highlight) => (
                        <div
                          key={highlight}
                          className="flex items-center gap-2.5 rounded-lg border border-line bg-white px-4 py-3 text-sm font-semibold text-navy"
                        >
                          <Check className="h-4 w-4 text-navy shrink-0 stroke-[2.5]" />
                          <span>{highlight}</span>
                        </div>
                      ))}
                    </div>

                    {/* Deliverables */}
                    <div className="space-y-3 pt-2">
                      <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-brand">
                        Key Scope &amp; Deliverables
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
        title="Need a Combined Plan, Build & Interior Quote?"
        description="Send us your plot dimensions or project location on WhatsApp and our team will guide you on the right next steps."
      />
    </>
  );
}
