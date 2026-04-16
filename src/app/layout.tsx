import "./globals.css";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { SiteHeader } from "@/components/layout/site-header";
import CookieBanner from "@/components/ui/cookie-banner";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap",
});

const siteUrl = "https://fyllup.club";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Fyllup | Dein Kaffee. Halber Preis. Überall.",
  description:
    "Der erste Club für Kaffeeliebhaber. Genieße dein Lieblingsgetränk zum halben Preis bei all unseren Partner-Cafés.",
  openGraph: {
    title: "Fyllup | Dein Kaffee. Halber Preis. Überall.",
    description:
      "Der erste Club für Kaffeeliebhaber. Genieße dein Lieblingsgetränk zum halben Preis bei all unseren Partner-Cafés.",
    url: siteUrl,
    siteName: "Fyllup",
    locale: "de_DE",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Fyllup — Dein Kaffee. Halber Preis. Überall.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Fyllup | Dein Kaffee. Halber Preis. Überall.",
    description:
      "Der erste Club für Kaffeeliebhaber. Genieße dein Lieblingsgetränk zum halben Preis bei all unseren Partner-Cafés.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de" className={`${inter.variable} snap-y snap-proximity`}>
      <body className="min-h-screen font-sans">
        <div className="flex min-h-screen flex-col">
          <SiteHeader />
          <div className="flex min-h-0 flex-1 flex-col">{children}</div>
        </div>
        <CookieBanner />
      </body>
    </html>
  );
}
