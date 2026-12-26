import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import GeneralInquiryForm from "@/components/GeneralInquiryForm";
import RequestHelp from "@/components/RequestHelp";
import { LocalBusinessSchema, BreadcrumbSchema } from "@/components/JsonLd";

export const metadata: Metadata = buildMetadata({
  title: "Contact Us — Umrah Transport Support",
  description:
    "Questions about Umrah transport? Reach Saudia Cabs on WhatsApp +966 59 894 7503, by phone, or send us a message. You can message us on WhatsApp at any hour.",
  path: "/contact/",
  keywords: [
    "contact saudia cabs",
    "umrah transport support",
    "whatsapp umrah taxi contact",
    "saudia cabs phone number",
  ],
});

export default function ContactPage() {
  return (
    <>
      <LocalBusinessSchema />
      <BreadcrumbSchema items={[{ name: "Home", url: "/" }, { name: "Contact", url: "/contact/" }]} />
      <Header />
      <main id="main-content">
        <section style={{ background: "var(--brand-gradient)", padding: "64px 0 56px" }}>
          <div className="container">
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "12px" }}>
              <Link href="/" style={{ color: "rgba(255,255,255,0.7)", fontSize: "14px", textDecoration: "none" }}>Home</Link>
              <span style={{ color: "rgba(255,255,255,0.5)", fontSize: "14px" }}>/</span>
              <span style={{ color: "#fff", fontSize: "14px" }}>Contact</span>
            </div>
            <h1 style={{ color: "#fff", fontSize: "42px", fontWeight: "700", marginBottom: "16px" }}>Contact Us</h1>
            <p style={{ color: "rgba(255,255,255,0.85)", fontSize: "18px", maxWidth: "560px", lineHeight: "1.7" }}>
              Questions about our service, fleet, or coverage? Send us a message or reach out directly — we will reply to your message.
            </p>
          </div>
        </section>
        <section style={{ paddingTop: "40px" }}>
          <div className="container" style={{ maxWidth: "820px" }}>
            <p style={{ fontSize: "15.5px" }}>
              Looking for a quick answer? Our <Link href="/faq/" style={{ color: "#1E73BE", fontWeight: 600, textDecoration: "underline" }}>frequently asked questions</Link> and{" "}
              <Link href="/pricing/" style={{ color: "#1E73BE", fontWeight: 600, textDecoration: "underline" }}>starting prices</Link> may help. To reserve a car,{" "}
              <Link href="/book-online/" style={{ color: "#1E73BE", fontWeight: 600, textDecoration: "underline" }}>book online</Link> or browse our <Link href="/routes/" style={{ color: "#1E73BE", fontWeight: 600, textDecoration: "underline" }}>popular routes</Link>. You can also
              learn more <Link href="/about/" style={{ color: "#1E73BE", fontWeight: 600, textDecoration: "underline" }}>about Saudia Cabs</Link>.
            </p>
          </div>
        </section>
        <GeneralInquiryForm />
        <RequestHelp />
      </main>
      <Footer />
    </>
  );
}
