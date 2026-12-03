import type { Metadata, Viewport } from "next";
import { Inter_Tight, Geist_Mono } from "next/font/google";
import "./globals.css";
import LenisProvider from "@/components/LenisProvider";
import Navbar from "@/components/Navbar";
import ClosingSunriseSection from "@/components/home/ClosingSunriseSection";
import Footer from "@/components/Footer";
import GetInTouchModal from "@/components/GetInTouchModal";
import PrecisionCursor from "@/components/PrecisionCursor";
import { COMPANY } from "@/data/company";

const interTight = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-inter-tight",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://heloxpower.com"),
  alternates: {
    canonical: "./",
  },
  title: {
    default: "Helox Power | Precision Solar Inverters & Energy Technology",
    template: "%s | Helox Power",
  },
  description:
    "Helox Power engineers high-efficiency single-phase and three-phase grid-tie solar inverters (1.2 kW – 60 kW) with real-time monitoring and 24/7 after-sales support across India.",
  keywords: [
    "Helox Power",
    "Helox Power Pvt. Ltd.",
    "solar inverter India",
    "on-grid solar inverter",
    "single phase solar inverter",
    "three phase solar inverter",
    "X1 Mini G4",
    "X1 Boost G4",
    "X3 MIC G2",
    "X3 Pro G2",
    "X3 MGA G2",
    "solar inverter Gandhinagar",
  ],
  authors: [{ name: "Helox Power Pvt. Ltd." }],
  creator: "Helox Power Pvt. Ltd.",
  publisher: "Helox Power Pvt. Ltd.",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "Helox Power | Powering a Brighter Future",
    description:
      "Intelligent solar energy solutions engineered for reliable performance, efficiency and a more sustainable tomorrow.",
    url: "https://heloxpower.com",
    siteName: "Helox Power",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/assets/scenes/hero-solar-architecture.jpg",
        width: 1200,
        height: 630,
        alt: "Helox Power Grid-Tie Solar Inverters & Energy Technology",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Helox Power | Precision Solar Inverters & Energy Technology",
    description:
      "High-efficiency single-phase and three-phase grid-tie solar inverters (1.2 kW – 60 kW) engineered for Indian solar conditions.",
    images: ["/assets/scenes/hero-solar-architecture.jpg"],
  },
};

const ORGANIZATION_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: COMPANY.legalName,
  alternateName: "Helox Power",
  url: "https://heloxpower.com",
  logo: "https://heloxpower.com/assets/brand/helox-logo-alt.png",
  email: COMPANY.emailInfo,
  telephone: COMPANY.phone,
  address: {
    "@type": "PostalAddress",
    streetAddress: COMPANY.address,
    addressLocality: "Gandhinagar",
    addressRegion: "Gujarat",
    postalCode: "382421",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: COMPANY.coordinates.lat,
    longitude: COMPANY.coordinates.lng,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${interTight.variable} ${geistMono.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-white text-[#080B12] font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ORGANIZATION_JSON_LD) }}
        />
        <LenisProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <ClosingSunriseSection />
          <Footer />
          <GetInTouchModal />
          <PrecisionCursor />
        </LenisProvider>
      </body>
    </html>
  );
}
