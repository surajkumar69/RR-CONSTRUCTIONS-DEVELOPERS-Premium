import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { SITE } from "@/lib/site";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${SITE.name} | House Construction, Planning & Interiors in Bangalore`,
    template: `%s | ${SITE.name}`,
  },
  description:
    "RR CONSTRUCTIONS & DEVELOPERS — Trusted residential construction, 2D/3D house design & planning, and modern interior design company in Horamavu, Bangalore, Karnataka. BUILD • PLAN • GROW.",
  keywords: [
    "RR Constructions and Developers",
    "construction company in Horamavu",
    "house construction Bangalore",
    "house design and planning Bangalore",
    "2D 3D house plans Bangalore",
    "interior design Horamavu",
    "modular kitchen Bangalore",
    "independent house construction Bangalore",
  ],
  openGraph: {
    title: `${SITE.name} — ${SITE.tagline}`,
    description:
      "Modern residential construction, house planning, and bespoke interior design in Horamavu, Bangalore.",
    type: "website",
    locale: "en_IN",
    siteName: SITE.name,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "GeneralContractor",
    name: SITE.name,
    slogan: SITE.tagline,
    telephone: SITE.phone,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Horamavu, Bangalore",
      addressRegion: "Karnataka",
      addressCountry: "IN",
    },
    areaServed: "Bangalore, Karnataka",
    serviceType: [
      "House Design & Planning",
      "House Construction",
      "Interior Design",
    ],
  };

  return (
    <html lang="en" className={`${inter.variable} ${manrope.variable}`}>
      <body className="flex min-h-screen flex-col bg-white text-[#1c2026] antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <a
          href="#main-content"
          className="visually-hidden focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-navy focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
