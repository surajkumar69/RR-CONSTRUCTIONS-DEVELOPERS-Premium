import React from "react";
import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, ArrowUpRight } from "lucide-react";
import { NAV_LINKS, SITE } from "@/lib/site";
import { SERVICES } from "@/data/content";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy-dark text-white">
      {/* Main Footer Grid */}
      <div className="mx-auto max-w-7xl px-5 sm:px-8 pt-16 pb-12">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-6">
            <Link
              href="/"
              className="inline-flex items-center rounded-lg bg-white px-4 py-2.5 shadow-sm"
              aria-label={`${SITE.name} — Home`}
            >
              <div className="relative h-14 w-36">
                <Image
                  src={SITE.logoPath}
                  alt={`${SITE.name} logo`}
                  fill
                  loading="lazy"
                  sizes="144px"
                  className="object-contain"
                />
              </div>
            </Link>
            <div className="space-y-3">
              <p className="text-xs font-semibold tracking-[0.22em] text-white/75 uppercase">
                {SITE.tagline}
              </p>
              <p className="text-sm leading-relaxed text-white/75 max-w-sm">
                Serving Horamavu and Bangalore with disciplined architectural
                planning, dependable residential construction, and refined modern
                home interiors.
              </p>
            </div>
            <div>
              <a
                href={SITE.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-md bg-[#25D366] px-5 py-3 text-sm font-semibold text-[#062112] shadow-sm transition-all duration-200 hover:bg-[#2be06f] hover:shadow-md active:scale-[0.98]"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>Chat on WhatsApp</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 sm:col-span-1 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-white/60">
              Company
            </h3>
            <ul className="space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/80 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-3 sm:col-span-1 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-white/60">
              Services
            </h3>
            <ul className="space-y-2.5">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/services#${service.slug}`}
                    className="text-sm text-white/80 transition-colors hover:text-white"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-white/60">
              Contact Details
            </h3>
            <ul className="space-y-4 text-sm text-white/85">
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 mt-0.5 shrink-0 text-white/60" />
                <span>{SITE.location}</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="h-4 w-4 mt-0.5 shrink-0 text-white/60" />
                <div className="space-y-1">
                  <p className="font-medium text-white">{SITE.phone}</p>
                  <p className="text-white/75 text-xs">Alt: {SITE.altPhone}</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <WhatsAppIcon className="h-4 w-4 mt-0.5 shrink-0 text-[#25D366]" />
                <a
                  href={SITE.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/90 underline underline-offset-4 decoration-white/30 hover:decoration-[#25D366] hover:text-white transition-colors"
                >
                  WhatsApp Primary Enquiry
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-5 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>
            © {year} {SITE.name}. All rights reserved.
          </p>
          <p>{SITE.location}</p>
        </div>
      </div>
    </footer>
  );
}
