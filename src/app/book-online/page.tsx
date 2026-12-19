import type { Metadata } from "next";
import { Suspense } from "react";
import { buildMetadata } from "@/lib/seo";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import BookingExperience from "@/components/booking/BookingExperience";
import RequestHelp from "@/components/RequestHelp";
import { LocalBusinessSchema, BreadcrumbSchema } from "@/components/JsonLd";

export const metadata: Metadata = buildMetadata({
  title: "Book Umrah Taxi Online Before You Travel",
  description:
    "Book your Umrah taxi online from anywhere: airport transfers, Ziyarat tours and Makkah–Madinah rides. Send your trip details and we confirm on WhatsApp.",
  path: "/book-online/",
  keywords: [
    "book umrah ride online",
    "umrah transport booking",
    "book taxi makkah madinah",
    "online booking umrah taxi",
    "book airport transfer saudi",
  ],
});

export default function BookOnlinePage() {
  return (
    <>
      <LocalBusinessSchema />
      <BreadcrumbSchema items={[{ name: "Home", url: "/" }, { name: "Book Online", url: "/book-online/" }]} />
      <Header />
      <main id="main-content">
        <section style={{ background: "var(--brand-gradient)", padding: "32px 0 28px" }}>
          <div className="container">
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "12px" }}>
              <Link href="/" style={{ color: "rgba(255,255,255,0.7)", fontSize: "14px", textDecoration: "none" }}>Home</Link>
              <span style={{ color: "rgba(255,255,255,0.5)", fontSize: "14px" }}>/</span>
              <span style={{ color: "#fff", fontSize: "14px" }}>Book Online</span>
            </div>
            <h1 style={{ color: "#fff", fontSize: "36px", fontWeight: "700", marginBottom: "8px" }}>Book Your Ride</h1>
            <p style={{ color: "rgba(255,255,255,0.85)", fontSize: "18px", maxWidth: "560px", lineHeight: "1.7" }}>
              Tell us about your trip and we&apos;ll send your quote on WhatsApp. No payment needed online.
            </p>
          </div>
        </section>
        <Suspense fallback={null}>
          <BookingExperience />
        </Suspense>
        <RequestHelp />
      </main>
      <Footer />
    </>
  );
}
