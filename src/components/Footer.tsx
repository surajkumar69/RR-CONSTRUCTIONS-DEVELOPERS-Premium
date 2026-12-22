import React from "react";
import Link from "next/link";
import { MapPin, Phone, ArrowUpRight } from "lucide-react";
import { NAV_LINKS, SITE } from "@/lib/site";
import { SERVICES } from "@/data/content";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy-dark text-white">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 pt-16 pb-12">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand Column with Large Complete Logo */}
          <div className="lg:col-span-4 space-y-6">
            <Link
              href="/"
              className="inline-block rounded-xl bg-white px-5 py-3 shadow-md transition-transform duration-200 hover:scale-[1.01]"
              aria-label={`${SITE.name} — Home`}
            >
              <img
                src={SITE.logoPath}
                alt={`${SITE.name} — ${SITE.tagline}`}
                width={1024}
                height={576}
                loading="lazy"
                className="h-[96px] sm:h-[112px] w-auto object-contain"
              />
            </Link>

            <p className="text-sm leading-relaxed text-white/75 max-w-sm">
              Residential construction, property &amp; layout development,
              architectural planning, interior design, and project management
              serving Horamavu and Bangalore.
            </p>

            <div>
              <a
                href={SITE.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-md bg-[#25D366] px-5 py-3 text-sm font-bold text-[#062112] shadow-sm transition-all duration-200 hover:bg-[#2be06f] hover:shadow-md active:scale-[0.98]"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>WhatsApp Enquiry</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2 space-y-4">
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

          {/* Services */}
          <div className="lg:col-span-3 space-y-4">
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
              <li>
                <Link
                  href="/#home-loans"
                  className="text-sm text-white/80 transition-colors hover:text-white"
                >
                  Home Loan &amp; Financing Assistance
                </Link>
              </li>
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
                  <p className="font-semibold text-white">{SITE.phone}</p>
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
                  Chat on WhatsApp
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
          <p>
            {SITE.tagline} • {SITE.shortLocation}
          </p>
        </div>
      </div>
    </footer>
  );
}
