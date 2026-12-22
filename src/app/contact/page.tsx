import type { Metadata } from "next";
import { MapPin, Phone, ExternalLink, Clock } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { ContactForm } from "@/components/ContactForm";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact RR CONSTRUCTIONS & DEVELOPERS in Horamavu, Bangalore. Reach us on WhatsApp (+91 98455 40106) or submit your residential project enquiry.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact Us"
        title="Start Your Project Conversation"
        description="Connect with RR CONSTRUCTIONS & DEVELOPERS for residential & commercial construction, property development, architectural planning, interiors, or project management in Bangalore."
        currentPage="Contact"
      />

      <section className="py-16 sm:py-24 bg-surface/60">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            {/* Left Info Panel */}
            <div className="lg:col-span-5 space-y-6">
              {/* Primary WhatsApp Highlight Card */}
              <div className="rounded-2xl bg-navy p-7 sm:p-8 text-white bg-arch-grid shadow-lg space-y-5">
                <div className="space-y-2">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/70">
                    Primary Contact
                  </p>
                  <h2 className="text-2xl font-bold">
                    Instant WhatsApp Enquiry
                  </h2>
                  <p className="text-sm text-white/80 leading-relaxed">
                    Chat directly with our team to share plot dimensions, floor
                    plan ideas, or interior design requirements.
                  </p>
                </div>

                <a
                  href={SITE.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2.5 rounded-md bg-[#25D366] px-6 py-4 text-sm font-bold text-[#062112] shadow-md transition-all duration-200 hover:bg-[#2be06f] hover:-translate-y-0.5"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                  <span>Message on WhatsApp</span>
                </a>
              </div>

              {/* Details Card */}
              <div className="rounded-2xl border border-line bg-white p-7 space-y-6 shadow-[0_4px_20px_rgba(9,43,91,0.04)]">
                <h2 className="text-lg font-bold text-navy">
                  Business Details
                </h2>

                <div className="space-y-5 text-sm">
                  <div className="flex items-start gap-3.5">
                    <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-navy/8 text-navy">
                      <Phone className="h-4 w-4" />
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-brand">
                        Phone Numbers
                      </p>
                      <p className="font-semibold text-navy text-base">
                        {SITE.phone}
                      </p>
                      <p className="text-slate-brand">
                        Alternative: <span className="font-medium text-navy">{SITE.altPhone}</span>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-navy/8 text-navy">
                      <MapPin className="h-4 w-4" />
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-brand">
                        Office Location
                      </p>
                      <p className="font-semibold text-navy">
                        {SITE.location}
                      </p>
                      <a
                        href={SITE.mapsLinkUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-navy underline underline-offset-4 decoration-navy/30 hover:decoration-navy"
                      >
                        <span>Open in Google Maps</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-navy/8 text-navy">
                      <Clock className="h-4 w-4" />
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-brand">
                        Service Area
                      </p>
                      <p className="text-slate-brand leading-relaxed">
                        Horamavu, Kalkere, Kalyan Nagar, Hennur, Banaswadi &amp;
                        surrounding areas across Bangalore, Karnataka.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Form Panel */}
            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>

          {/* Google Maps Section */}
          <div className="mt-14 space-y-5">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-navy">
                  Location Map
                </p>
                <h2 className="text-2xl font-bold text-navy sm:text-3xl mt-1">
                  Horamavu, Bangalore
                </h2>
              </div>
              <a
                href={SITE.mapsLinkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy hover:underline underline-offset-4"
              >
                <span>View Larger Map</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>

            <div className="overflow-hidden rounded-2xl border border-line bg-white shadow-[0_6px_28px_rgba(9,43,91,0.06)]">
              <iframe
                title="Google Maps location for Horamavu, Bangalore, Karnataka"
                src={SITE.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-[380px] w-full border-0 sm:h-[440px]"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
