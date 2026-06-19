import type { Metadata, Viewport } from "next";
import { Taviraj, Open_Sans } from "next/font/google";
import "./globals.css";
import { SITE_URL } from "@/lib/env";
import { brand } from "@content/site";
import Analytics from "@/components/Analytics";
import CookieConsent from "@/components/CookieConsent";
import AttributionInit from "@/components/AttributionInit";

// luvly.care pairs Taviraj (serif display) with Open Sans (body).
const serif = Taviraj({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const sans = Open_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: brand.seoTitle,
    template: `%s · ${brand.name}`,
  },
  description: brand.seoDescription,
  applicationName: brand.name,
  authors: [{ name: brand.name }],
  keywords: [
    "morning routine",
    "de-puff",
    "gua sha",
    "face massage",
    "puffy face",
    "facial puffiness",
    "morning ritual",
    "breathwork",
    "wellness app",
  ],
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: brand.name,
    title: brand.seoTitle,
    description: brand.seoDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: brand.seoTitle,
    description: brand.seoDescription,
  },
  robots: { index: true, follow: true },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: "#FBF8F3",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        {children}
        <AttributionInit />
        <Analytics />
        <CookieConsent />
      </body>
    </html>
  );
}
