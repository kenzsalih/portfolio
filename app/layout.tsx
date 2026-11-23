import type { Metadata } from "next";
import { Geist, Geist_Mono, Instrument_Serif, JetBrains_Mono } from "next/font/google";

import { AppShell } from "@/components/layout/app-shell";
import { CustomCursor } from "@/components/shared/custom-cursor";
import "@/styles/globals.css";

const geistSans = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-role",
  weight: "500",
  subsets: ["latin"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-display",
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
const siteDescription = "Kenz Salih is a full-stack developer building web platforms, ERP and operations systems, and mobile apps.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Kenz Salih · Full-stack developer", template: "%s · Kenz Salih" },
  description: siteDescription,
  openGraph: { type: "website", siteName: "Kenz Salih", title: "Kenz Salih · Full-stack developer", description: siteDescription },
  twitter: { card: "summary_large_image", title: "Kenz Salih · Full-stack developer", description: siteDescription },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}>
      <body><AppShell>{children}</AppShell><CustomCursor /></body>
    </html>
  );
}
