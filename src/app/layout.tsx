import type { Metadata, Viewport } from "next";
// Self-hosted (no Google fetch at build time, which broke Vercel builds).
import "@fontsource/roboto/latin-300.css";
import "@fontsource/roboto/latin-400.css";
import "@fontsource/roboto/latin-500.css";
import "@fontsource/roboto/latin-700.css";
import "./globals.css";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import MobileActionBar from "@/components/MobileActionBar";

const BASE_URL = "https://www.saudiacabs.com";

export const viewport: Viewport = {
  themeColor: "#00008B",
  // Lets the fixed bottom bar clear the iPhone home indicator (env(safe-area-inset-bottom)).
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: "Saudia Cabs — Private Chauffeur & Taxi in Saudi Arabia",
    template: "%s | Saudia Cabs",
  },
  description:
    "Private chauffeur, taxi, airport transfers and cross-border rides across Saudi Arabia: Riyadh, Jeddah, Makkah, Madinah, Dammam. Fixed quotes, enquiries 24/7.",
  keywords: [
    "private chauffeur saudi arabia",
    "taxi service saudi arabia",
    "umrah ride",
    "umrah transportation",
    "makkah airport transfer",
    "madinah airport transfer",
    "jeddah airport to makkah",
    "ziyarat tour makkah",
    "ziyarat tour madinah",
    "makkah madinah transfer",
    "umrah car rental saudi arabia",
    "hajj umrah transport",
    "saudia cabs",
    "umrah taxi service",
    "group umrah transport",
  ],
  authors: [{ name: "Saudia Cabs" }],
  creator: "Saudia Cabs",
  publisher: "Saudia Cabs",
  formatDetection: { telephone: true, email: false },
  alternates: {
    canonical: BASE_URL,
  },
  // Paste the codes from Google Search Console / Bing Webmaster Tools into these Vercel env vars.
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
    other: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION ? { "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION } : undefined,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: BASE_URL,
    siteName: "Saudia Cabs",
    title: "Saudia Cabs — Private Chauffeur & Taxi in Saudi Arabia",
    description:
      "Private chauffeur, taxi and airport transfers across Saudi Arabia, plus Umrah and Ziyarat transport in Makkah and Madinah. Book on WhatsApp: +966 59 894 7503",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Saudia Cabs — Private Chauffeur & Taxi in Saudi Arabia",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Saudia Cabs — Private Chauffeur & Taxi in Saudi Arabia",
    description:
      "Private chauffeur, taxi and airport transfers across Saudi Arabia. Booking enquiries 24/7. Book on WhatsApp.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  // Geo targeting for Saudi Arabia
  other: {
    "geo.region": "SA-02",
    "geo.placename": "Makkah, Saudi Arabia",
    "geo.position": "21.3891;39.8579",
    "ICBM": "21.3891, 39.8579",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full flex flex-col">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        {children}
        <FloatingWhatsApp />
        <MobileActionBar />
      </body>
    </html>
  );
}

