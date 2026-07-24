import type { Metadata } from "next";
import { Fraunces } from "next/font/google";
import localFont from "next/font/local";

import { Analytics } from "@/components/site/analytics";
import { ScrollProgress } from "@/components/site/scroll-progress";
import { publicEnvironment } from "@/lib/env";
import "./globals.css";

// Display face: TEMPORARY stand-in. The licensed Agatha web font is not
// rendering reliably across browsers, so headings use Fraunces - a warm,
// old-style editorial serif (self-hosted by next/font, so no external request
// and no OTS-sanitizer risk) - as a close-in-spirit substitute until the
// Agatha web licence and file are sorted. Kept on the --font-agata variable so
// every token and class is unchanged; its true italic also gives the hero's
// one italic display line a real cut instead of a synthesised slant. Optical
// sizing is left to the browser (font-optical-sizing: auto) so large headings
// pick up the display cut automatically. See KNOWN_ISSUES.md sec 2.
const agata = Fraunces({
  subsets: ["latin"],
  variable: "--font-agata",
  style: ["normal", "italic"],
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
