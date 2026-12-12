import type { Metadata } from "next";
import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GeneralInquiryForm from "@/components/GeneralInquiryForm";
import RequestHelp from "@/components/RequestHelp";
import { LocalBusinessSchema, BreadcrumbSchema } from "@/components/JsonLd";

export const metadata: Metadata = buildMetadata({
  title: "اتصل بنا",
  absoluteTitle: "اتصل بنا — دعم النقل | سعودية كابس",
  description:
    "لديك سؤال عن خدمات النقل؟ تواصل مع سعودية كابس عبر واتساب +966 59 894 7503 أو بالهاتف أو أرسل لنا رسالة. يمكنك مراسلتنا على واتساب في أي وقت.",
  path: "/ar/contact/",
});

export default function ArabicContactPage() {
  return (
    <>
      <LocalBusinessSchema />
      <BreadcrumbSchema items={[{ name: "الرئيسية", url: "/ar/" }, { name: "اتصل بنا", url: "/ar/contact/" }]} />
      <Header />
      <main id="main-content">
        <section style={{ background: "var(--brand-gradient)", padding: "64px 0 56px" }}>
          <div className="container">
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "12px" }}>
              <Link href="/ar/" style={{ color: "rgba(255,255,255,0.7)", fontSize: "14px", textDecoration: "none" }}>الرئيسية</Link>
              <span style={{ color: "rgba(255,255,255,0.5)", fontSize: "14px" }}>/</span>
              <span style={{ color: "#fff", fontSize: "14px" }}>اتصل بنا</span>
            </div>
            <h1 style={{ color: "#fff", fontSize: "42px", fontWeight: "700", marginBottom: "16px" }}>اتصل بنا</h1>
            <p style={{ color: "rgba(255,255,255,0.85)", fontSize: "18px", maxWidth: "560px", lineHeight: "1.9" }}>
              لديك أسئلة عن خدماتنا أو أسطولنا أو مناطق التغطية؟ أرسل لنا رسالة أو تواصل معنا مباشرة — أرسل لنا رسالة وسنرد عليك.
            </p>
          </div>
        </section>
        <GeneralInquiryForm lang="ar" heading="أرسل لنا رسالة" messageLabel="الرسالة" messagePlaceholder="كيف يمكننا مساعدتك؟" />
        <RequestHelp lang="ar" />
      </main>
      <Footer />
    </>
  );
}
