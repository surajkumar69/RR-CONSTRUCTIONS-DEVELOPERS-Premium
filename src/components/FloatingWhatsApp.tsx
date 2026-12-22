import React from "react";
import { SITE } from "@/lib/site";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function FloatingWhatsApp() {
  return (
    <a
      href={SITE.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with RR Constructions & Developers on WhatsApp"
      className="wa-pulse fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full bg-[#25D366] px-4 py-3.5 text-sm font-semibold text-[#062112] shadow-[0_10px_30px_rgba(9,43,91,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#2be06f] sm:bottom-6 sm:right-6"
    >
      <WhatsAppIcon className="h-6 w-6 shrink-0" />
      <span className="hidden sm:inline pr-1">WhatsApp Us</span>
    </a>
  );
}
