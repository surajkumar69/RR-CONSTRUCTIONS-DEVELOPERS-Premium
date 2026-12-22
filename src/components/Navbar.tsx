"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { NAV_LINKS, SITE } from "@/lib/site";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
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
      className={`sticky top-0 z-40 w-full transition-all duration-300 border-b ${
        isScrolled
          ? "bg-white/95 backdrop-blur-md border-line shadow-[0_6px_28px_rgba(9,43,91,0.08)] py-2"
          : "bg-white border-line/70 py-3"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        {/* Original Brand Logo */}
        <Link
          href="/"
          className="group flex shrink-0 items-center gap-3 focus-visible:outline-navy"
          aria-label={`${SITE.name} — Home`}
        >
          <div className="relative h-12 w-24 sm:h-14 sm:w-28">
            <Image
              src={SITE.logoPath}
              alt={`${SITE.name} logo`}
              fill
              priority
              sizes="(max-width: 640px) 96px, 112px"
              className="object-contain object-left transition-transform duration-200 group-hover:scale-[1.02]"
            />
          </div>
          <div className="hidden xl:flex flex-col border-l border-line pl-3">
            <span className="font-display text-[13px] font-extrabold tracking-[0.06em] text-navy leading-tight">
              RR CONSTRUCTIONS
            </span>
            <span className="text-[11px] font-semibold tracking-[0.18em] text-slate-brand uppercase mt-0.5">
              {SITE.tagline}
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-1"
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
                className={`relative px-4 py-2 text-sm font-medium transition-colors rounded-md ${
                  isActive
                    ? "text-navy font-semibold"
                    : "text-slate-brand hover:text-navy hover:bg-surface"
                }`}
              >
                {link.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0.5 left-4 right-4 h-[2px] bg-navy rounded-full"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Desktop WhatsApp Primary CTA */}
        <div className="hidden lg:flex items-center shrink-0">
          <a
            href={SITE.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md bg-navy px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-navy-light hover:shadow-md active:scale-[0.98]"
          >
            <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
            <span>WhatsApp Enquiry</span>
          </a>
        </div>

        {/* Mobile Actions */}
        <div className="flex items-center gap-2 lg:hidden">
          <a
            href={SITE.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Enquire on WhatsApp"
            className="inline-flex items-center gap-1.5 rounded-md bg-navy px-3 py-2 text-xs font-semibold text-white"
          >
            <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
            <span>WhatsApp</span>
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
        <div className="lg:hidden fixed inset-0 top-[68px] z-50 flex">
          <button
            type="button"
            aria-label="Close navigation menu"
            onClick={() => setDrawerOpen(false)}
            className="fixed inset-0 top-[68px] bg-navy-dark/45 backdrop-blur-[2px]"
          />
          <nav
            id="mobile-nav-drawer"
            aria-label="Mobile Navigation"
            className="relative ml-auto flex h-full w-full max-w-xs flex-col justify-between bg-white px-6 py-8 shadow-2xl border-l border-line"
          >
            <div className="flex flex-col gap-1">
              <p className="px-3 pb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-brand">
                {SITE.tagline}
              </p>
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
                    className={`rounded-md px-3 py-3 text-base font-medium transition-colors ${
                      isActive
                        ? "bg-navy/5 text-navy font-semibold border-l-2 border-navy"
                        : "text-slate-brand hover:bg-surface hover:text-navy"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </div>

            <div className="border-t border-line pt-6 space-y-4">
              <a
                href={SITE.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-md bg-navy px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-navy-light"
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
