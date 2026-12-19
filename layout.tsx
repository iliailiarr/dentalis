import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import type { ReactNode } from "react";
import "./globals.css";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { siteConfig } from "@/lib/site";

const manrope = Manrope({
  subsets: ["latin", "cyrillic"],
  variable: "--font-manrope",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "DENTALIS — стоматология премиум-класса в Москве",
    template: "%s | DENTALIS",
  },
  description: siteConfig.description,
  applicationName: "DENTALIS",
  keywords: [
    "стоматология Москва",
    "премиальная стоматология",
    "имплантация зубов",
    "отбеливание зубов",
    "виниры",
    "ортодонтия",
    "профессиональная чистка зубов",
    "лечение зубов под микроскопом",
  ],
  authors: [{ name: "DENTALIS" }],
  openGraph: {
    type: "website",
    locale: "ru_RU",
    siteName: "DENTALIS",
    title: "DENTALIS — Уверенность начинается с улыбки",
    description: siteConfig.description,
    url: siteConfig.url,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#FAFAF7",
  width: "device-width",
  initialScale: 1,
};

function ClinicJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Dentist",
    name: "DENTALIS",
    description: siteConfig.description,
    slogan: siteConfig.slogan,
    telephone: `+${siteConfig.phone.href.slice(1)}`,
    email: siteConfig.email,
    url: siteConfig.url,
    priceRange: "₽₽₽",
    medicalSpecialty: "Dentistry",
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address.street,
      addressLocality: siteConfig.address.city,
      addressCountry: "RU",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: siteConfig.coordinates.lat,
      longitude: siteConfig.coordinates.lng,
    },
    openingHours: siteConfig.openingHours,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ru" className={`${manrope.variable} ${cormorant.variable}`}>
      <body className="flex min-h-screen flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[70] focus:rounded-full focus:bg-forest focus:px-5 focus:py-3 focus:text-sm focus:text-cream"
        >
          Перейти к содержанию
        </a>
        <SiteHeader />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <ClinicJsonLd />
      </body>
    </html>
  );
}
