export const SITE = {
  name: "RR CONSTRUCTIONS & DEVELOPERS",
  shortName: "RR Constructions",
  tagline: "BUILD • PLAN • GROW",
  phone: "+91 98455 40106",
  altPhone: "+91 7349683955",
  location: "Horamavu, Bangalore, Karnataka, India",
  shortLocation: "Horamavu, Bangalore",
  whatsappUrl: "https://wa.me/919845540106?text=hello",
  logoPath: "/images/rr-logo.jpg",
  mapsEmbedUrl:
    "https://www.google.com/maps?q=Horamavu,Bangalore,Karnataka,India&output=embed",
  mapsLinkUrl:
    "https://www.google.com/maps/search/?api=1&query=Horamavu,+Bangalore,+Karnataka,+India",
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/contact" },
] as const;

export function buildWhatsAppEnquiryUrl(message?: string): string {
  if (!message) return SITE.whatsappUrl;
  return `https://wa.me/919845540106?text=${encodeURIComponent(message)}`;
}
