import type { Metadata } from "next";
import localFont from "next/font/local";

import "./globals.css";

// Agatha display face. The source OTF (Fontself Maker output) is rejected by
// Chrome's OpenType Sanitizer and silently falls back to a serif, so it is
// rebuilt into a clean, OTS-safe WOFF2 (CFF desubroutinized, DSIG dropped).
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

export const metadata: Metadata = {
  title: {
    default: "MAVARI Creative Studio",
    template: "%s — MAVARI Creative Studio",
  },
  description: "A creative studio for the long term.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${agata.variable} ${geist.variable}`}>{children}</body>
    </html>
  );
}
