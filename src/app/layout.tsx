import type { Metadata } from "next";
import localFont from "next/font/local";

import { Analytics } from "@/components/site/analytics";
import { ScrollProgress } from "@/components/site/scroll-progress";
import { publicEnvironment } from "@/lib/env";
import "./globals.css";

// Agatha display face. The source OTF (Fontself Maker output) is rejected by
// Chrome's OpenType Sanitizer and silently falls back to a serif. It is rebuilt
// into a WOFF2 with TrueType (glyf) outlines converted from the original CFF via
// cu2qu, with the DSIG table dropped - the most OTS-lenient format. See
// scripts/build-agatha-font.py and KNOWN_ISSUES.md.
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
    <html lang="en">
      <body className={`${agata.variable} ${geist.variable}`}>
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <ScrollProgress />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
