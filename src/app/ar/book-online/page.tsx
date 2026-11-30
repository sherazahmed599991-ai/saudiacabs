import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BookingForm from "@/components/BookingForm";
import RequestHelp from "@/components/RequestHelp";
import { LocalBusinessSchema, BreadcrumbSchema } from "@/components/JsonLd";

export const metadata: Metadata = buildMetadata({
  title: "احجز رحلتك أونلاين",
  absoluteTitle: "احجز رحلتك أونلاين | سعودية كابس",
  description:
    "احجز سيارة أجرة خاصة في السعودية: توصيل من المطار، جولات زيارة، ورحلات بين مكة والمدينة. أرسل تفاصيل رحلتك ونؤكد لك عبر واتساب خلال دقائق.",
  path: "/ar/book-online/",
});

export default function ArabicBookOnlinePage() {
  return (
    <>
      <LocalBusinessSchema />
      <BreadcrumbSchema items={[{ name: "الرئيسية", url: "/ar/" }, { name: "احجز أونلاين", url: "/ar/book-online/" }]} />
      <Header />
      <main id="main-content">
        <section style={{ background: "var(--brand-gradient)", padding: "64px 0 56px" }}>
          <div className="container">
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "12px" }}>
              <Link href="/ar/" style={{ color: "rgba(255,255,255,0.7)", fontSize: "14px", textDecoration: "none" }}>الرئيسية</Link>
              <span style={{ color: "rgba(255,255,255,0.5)", fontSize: "14px" }}>/</span>
              <span style={{ color: "#fff", fontSize: "14px" }}>احجز أونلاين</span>
            </div>
            <h1 style={{ color: "#fff", fontSize: "42px", fontWeight: "700", marginBottom: "16px" }}>احجز رحلتك</h1>
            <p style={{ color: "rgba(255,255,255,0.85)", fontSize: "18px", maxWidth: "560px", lineHeight: "1.9" }}>
              املأ تفاصيل رحلتك أدناه وسنؤكد لك عبر واتساب خلال دقائق — لا حاجة للدفع عبر الإنترنت.
            </p>
          </div>
        </section>
        <Suspense fallback={null}>
          <BookingForm lang="ar" />
        </Suspense>
        <RequestHelp lang="ar" />
      </main>
      <Footer />
    </>
  );
}
