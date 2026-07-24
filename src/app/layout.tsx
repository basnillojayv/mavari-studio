import type { Metadata } from "next";
import localFont from "next/font/local";

import "./globals.css";

const agata = localFont({
  src: "./fonts/agata.otf",
  variable: "--font-agata",
  weight: "400",
  style: "normal",
  display: "swap",
});

const geist = localFont({
  src: [
    {
      path: "./fonts/geist-variable.ttf",
      weight: "100 900",
      style: "normal",
    },
    {
      path: "./fonts/geist-italic-variable.ttf",
      weight: "100 900",
      style: "italic",
    },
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
