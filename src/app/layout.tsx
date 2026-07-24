import type { Metadata } from "next";
import localFont from "next/font/local";

import { Analytics } from "@/components/site/analytics";
import { ConsentBanner } from "@/components/site/consent-banner";
import { IntroCurtain } from "@/components/site/intro-curtain";
import { ScrollProgress } from "@/components/site/scroll-progress";
import { StructuredData } from "@/components/site/structured-data";
import { publicEnvironment } from "@/lib/env";
import "./globals.css";

// Approved display face. The source's Fontself OTF is rejected by browser font
// sanitizers, so this WOFF2 is built from its native TrueType outlines with a
// correct TrueType sfnt signature (scripts/build-agatha-font.py). The supplied
// file is for local review only until MAVARI obtains a commercial web licence.
const agata = localFont({
  src: "./fonts/agata.woff2",
  variable: "--font-agata",
  weight: "400",
  style: "normal",
  display: "swap",
});

// Geist static weights, matching the export's tokens/fonts.css (300-700).
const geist = localFont({
  src: [
    { path: "./fonts/geist-light.ttf", weight: "300", style: "normal" },
    { path: "./fonts/geist-regular.ttf", weight: "400", style: "normal" },
    { path: "./fonts/geist-medium.ttf", weight: "500", style: "normal" },
    { path: "./fonts/geist-semibold.ttf", weight: "600", style: "normal" },
    { path: "./fonts/geist-bold.ttf", weight: "700", style: "normal" },
  ],
  variable: "--font-geist",
  display: "swap",
});

const description =
  "A boutique husband-and-wife creative studio building brand identity, websites, creative marketing and automation for the long term.";

export const metadata: Metadata = {
  metadataBase: new URL(publicEnvironment.NEXT_PUBLIC_SITE_URL),
  title: {
    default: "MAVARI Creative Studio",
    template: "%s \u2014 MAVARI Creative Studio",
  },
  description,
  openGraph: {
    type: "website",
    siteName: "MAVARI Creative Studio",
    title: "MAVARI Creative Studio",
    description,
    url: "/",
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${agata.variable} ${geist.variable}`}>
      <body>
        <StructuredData />
        <IntroCurtain />
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <ScrollProgress />
        {children}
        <Analytics />
        <ConsentBanner
          enabled={
            process.env.NODE_ENV === "production" &&
            Boolean(publicEnvironment.NEXT_PUBLIC_GA_MEASUREMENT_ID)
          }
        />
      </body>
    </html>
  );
}
