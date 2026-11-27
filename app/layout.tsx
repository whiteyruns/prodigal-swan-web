import type { Metadata } from "next";
import Script from "next/script";
import {
  Barlow,
  Barlow_Condensed,
  Big_Shoulders,
  Big_Shoulders_Stencil,
  IBM_Plex_Mono,
} from "next/font/google";
import { SiteShell } from "@/components/SiteShell";
import "./globals.css";

const bsStencil = Big_Shoulders_Stencil({
  subsets: ["latin"],
  weight: "variable",
  axes: ["opsz"],
  variable: "--font-bs-stencil",
  display: "swap",
});

const bs = Big_Shoulders({
  subsets: ["latin"],
  weight: "variable",
  axes: ["opsz"],
  variable: "--font-bs",
  display: "swap",
});

const barlow = Barlow({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-barlow",
  display: "swap",
});

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-barlow-condensed",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["500"],
  variable: "--font-plex-mono",
  display: "swap",
});

const SITE_URL = "https://prodigalswan.com";
const OG_IMAGE = "/images/gallery-golden-hour.jpg";
const DESCRIPTION =
  "A fire-breathing, LED-lit art car built on a 1996 Taylor-Dunn cargo mover. Available for festivals, parades, brand activations, film shoots, and private bookings. Las Vegas, NV.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Prodigal Swan — Fire-breathing art car, Las Vegas",
    template: "%s — Prodigal Swan",
  },
  description: DESCRIPTION,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Prodigal Swan — Fire-breathing art car, Las Vegas",
    description: DESCRIPTION,
    url: SITE_URL,
    siteName: "Prodigal Swan",
    images: [
      {
        url: OG_IMAGE,
        width: 1600,
        height: 1200,
        alt: "Prodigal Swan at golden hour on the Black Rock playa",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Prodigal Swan — Fire-breathing art car, Las Vegas",
    description: DESCRIPTION,
    images: [OG_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Prodigal Swan",
  image: `${SITE_URL}${OG_IMAGE}`,
  description: DESCRIPTION,
  url: SITE_URL,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Las Vegas",
    addressRegion: "NV",
    addressCountry: "US",
  },
  areaServed: [
    { "@type": "Country", name: "United States" },
    { "@type": "Place", name: "Black Rock City, NV" },
  ],
  priceRange: "$5,000 per 6-hour event",
  founder: { "@type": "Organization", name: "Dust to Dust Collective" },
  foundingDate: "2016",
  sameAs: [
    "https://instagram.com/prodigal_swan",
    "https://www.swanforestcamp.com",
  ],
  knowsAbout: [
    "Art car",
    "Mutant vehicle",
    "Burning Man",
    "Fire effects",
    "LED lighting",
    "Festival activation",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      data-theme="shop"
      className={`${bsStencil.variable} ${bs.variable} ${barlow.variable} ${barlowCondensed.variable} ${plexMono.variable}`}
    >
      <body>
        <Script
          id="ld-localbusiness"
          type="application/ld+json"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
