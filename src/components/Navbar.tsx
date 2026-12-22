"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { NAV_LINKS, SITE } from "@/lib/site";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrawerOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [drawerOpen]);

  return (
    <header
      className={`sticky top-0 z-40 w-full border-b transition-all duration-300 ${
        isScrolled
          ? "bg-white/97 backdrop-blur-md border-line shadow-[0_8px_32px_rgba(9,43,91,0.1)] py-1.5"
          : "bg-white border-line/80 py-2.5 sm:py-3"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-8">
        {/* Prominent Original Brand Logo — exact 1024x576 (16:9) aspect ratio, zero cropping */}
        <Link
          href="/"
          aria-label={`${SITE.name} — Home`}
          className="group shrink-0 py-0.5 focus-visible:outline-navy"
        >
          <img
            src={SITE.logoPath}
            alt={`${SITE.name} — ${SITE.tagline}`}
            width={1024}
            height={576}
            decoding="async"
            fetchPriority="high"
            className={`block w-auto object-contain transition-all duration-300 group-hover:opacity-95 ${
              isScrolled
                ? "h-[62px] sm:h-[72px] lg:h-[80px]"
                : "h-[74px] sm:h-[88px] lg:h-[108px] xl:h-[116px]"
            }`}
          />
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-1 xl:gap-2"
        >
          {NAV_LINKS.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={`relative px-3.5 xl:px-4 py-2.5 text-[14px] tracking-[0.01em] transition-colors rounded-md ${
                  isActive
                    ? "text-navy font-bold"
                    : "text-slate-brand font-medium hover:text-navy hover:bg-surface"
                }`}
              >
                {link.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-1 left-3.5 right-3.5 xl:left-4 xl:right-4 h-[2px] bg-navy rounded-full"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Primary WhatsApp CTA */}
        <div className="hidden lg:flex items-center shrink-0">
          <a
            href={SITE.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 rounded-md bg-navy px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-navy-light hover:shadow-md active:scale-[0.98]"
          >
            <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
            <span>WhatsApp Enquiry</span>
          </a>
        </div>

        {/* Mobile Actions — keeping logo prominent and controls uncluttered */}
        <div className="flex items-center gap-2 lg:hidden shrink-0">
          <a
            href={SITE.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Enquire on WhatsApp"
            className="inline-flex h-10 w-10 sm:w-auto sm:px-3.5 items-center justify-center gap-1.5 rounded-md bg-navy text-xs font-semibold text-white shadow-sm"
          >
            <WhatsAppIcon className="h-4.5 w-4.5 text-[#25D366]" />
            <span className="hidden sm:inline">WhatsApp</span>
          </a>
          <button
            type="button"
            onClick={() => setDrawerOpen((prev) => !prev)}
            aria-expanded={drawerOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={drawerOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-line text-navy transition-colors hover:bg-surface"
          >
            {drawerOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {drawerOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <button
            type="button"
            aria-label="Close navigation menu"
            onClick={() => setDrawerOpen(false)}
            className="fixed inset-0 bg-navy-dark/50 backdrop-blur-[2px]"
          />
          <nav
            id="mobile-nav-drawer"
            aria-label="Mobile Navigation"
            className="relative ml-auto flex h-full w-full max-w-xs flex-col justify-between bg-white px-6 py-6 shadow-2xl border-l border-line overflow-y-auto"
          >
            <div>
              <div className="flex items-center justify-between border-b border-line pb-4 mb-5">
                <Link
                  href="/"
                  onClick={() => setDrawerOpen(false)}
                  aria-label={`${SITE.name} — Home`}
                >
                  <img
                    src={SITE.logoPath}
                    alt={`${SITE.name} logo`}
                    width={1024}
                    height={576}
                    className="h-[68px] w-auto object-contain"
                  />
                </Link>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close menu"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-line text-navy hover:bg-surface"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="flex flex-col gap-1">
                {NAV_LINKS.map((link) => {
                  const isActive =
                    link.href === "/"
                      ? pathname === "/"
                      : pathname.startsWith(link.href);
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setDrawerOpen(false)}
                      aria-current={isActive ? "page" : undefined}
                      className={`rounded-md px-3.5 py-3 text-base font-medium transition-colors ${
                        isActive
                          ? "bg-navy/5 text-navy font-bold border-l-2 border-navy"
                          : "text-slate-brand hover:bg-surface hover:text-navy"
                      }`}
                    >
                      {link.label}
                    </Link>
                  );
                })}
              </div>
            </div>

            <div className="border-t border-line pt-6 mt-6 space-y-4">
              <a
                href={SITE.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-md bg-navy px-4 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-navy-light"
              >
                <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
                <span>WhatsApp Enquiry</span>
              </a>
              <div className="text-xs text-slate-brand space-y-1">
                <p className="font-semibold text-navy">{SITE.location}</p>
                <p>{SITE.phone}</p>
                <p>Alt: {SITE.altPhone}</p>
              </div>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
