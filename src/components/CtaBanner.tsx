import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SITE } from "@/lib/site";
import { WhatsAppIcon } from "./WhatsAppIcon";

interface CtaBannerProps {
  title?: string;
  description?: string;
}

export function CtaBanner({
  title = "Planning Your Home in Bangalore?",
  description = "Start a conversation with RR Constructions & Developers. Share your plot details, floor plan ideas, or interior goals directly on WhatsApp.",
}: CtaBannerProps) {
  return (
    <section className="relative overflow-hidden bg-navy text-white bg-arch-grid">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-white/5 blur-3xl"
      />
      <div className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/70">
              {SITE.tagline} • {SITE.shortLocation}
            </p>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-[2.75rem] leading-[1.12]">
              {title}
            </h2>
            <p className="text-base sm:text-lg text-white/80 leading-relaxed">
              {description}
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center shrink-0">
            <a
              href={SITE.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 rounded-md bg-[#25D366] px-7 py-4 text-sm font-bold text-[#062112] shadow-lg transition-all duration-200 hover:bg-[#2be06f] hover:-translate-y-0.5 active:scale-[0.98]"
            >
              <WhatsAppIcon className="h-5 w-5" />
              <span>WhatsApp Enquiry</span>
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-md border border-white/30 bg-white/5 px-6 py-4 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-200 hover:bg-white/15 hover:border-white/55"
            >
              <span>Contact Form</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
