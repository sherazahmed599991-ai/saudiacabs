import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import { Compass, CheckCircle, ArrowRight } from "lucide-react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { ServiceSchema, BreadcrumbSchema, FAQSchema } from "@/components/JsonLd";

export const metadata: Metadata = buildMetadata({
  title: "Miqat Transfer — Madinah to Makkah Taxi",
  description:
    "Private Madinah to Makkah taxi with a Miqat stop at Dhul Hulaifah (Abyar Ali). Tell us when you book and ask about any charge. WhatsApp +966 59 894 7503.",
  path: "/services/miqat-transfer/",
  keywords: [
    "miqat transfer",
    "miqat taxi",
    "dhul hulaifah taxi",
    "juhfah taxi",
    "qarn al manazil taxi",
    "yalamlam taxi",
    "ihram transfer saudi arabia",
    "miqat to makkah taxi",
  ],
});

const miqatPoints = [
  { name: "Dhul Hulaifah (Abyar Ali)", desc: "Miqat for pilgrims coming from Madinah." },
  { name: "Al-Juhfah (Rabigh)", desc: "Miqat for pilgrims arriving from Syria, Egypt and North Africa." },
  { name: "Qarn al-Manazil (As-Sayl)", desc: "Miqat for pilgrims coming from Najd and the east." },
  { name: "Yalamlam", desc: "Miqat for pilgrims arriving from Yemen and the south." },
  { name: "Dhat Irq", desc: "Miqat for pilgrims coming from Iraq and the northeast." },
];

const faqs = [
  { q: "What is a Miqat?", a: "The Miqat is a designated boundary point where pilgrims must enter the state of Ihram before continuing their journey into Makkah for Umrah or Hajj. There are five main Miqat points around Makkah, each corresponding to the direction pilgrims are travelling from." },
  { q: "Can you stop at a Miqat on the way to Makkah?", a: "Yes. We provide a Miqat stop at Dhul Hulaifah (Abyar Ali) on the Madinah to Makkah route. Tell us when you book that you want it, and ask us whether there is a charge. We do not offer a Miqat stop on the Jeddah Airport to Makkah transfer. For other routes, ask us before you book." },
  { q: "Can I request a specific Miqat point?", a: "You can ask. Send your route and the Miqat you have in mind on WhatsApp, and we will tell you whether we can arrange it." },
  { q: "How long does the stop take?", a: "The waiting time is agreed with you before you book." },
  { q: "How do I book a Miqat stop?", a: "WhatsApp us at +966 59 894 7503 with your travel route, date and number of passengers. We will reply with the price and tell you whether there is a charge for the stop." },
];

export default function MiqatTransferPage() {
  return (
    <>
      <ServiceSchema
        name="Miqat Transfer Service"
        description="Private road transfer from Madinah to Makkah with a Miqat stop available at Dhul Hulaifah (Abyar Ali)."
        url="/services/miqat-transfer/"
      />
      <BreadcrumbSchema items={[
        { name: "Home", url: "/" },
        { name: "Services", url: "/services/" },
        { name: "Miqat Transfer", url: "/services/miqat-transfer/" },
      ]} />
      <FAQSchema faqs={faqs} />
      <Header />
      <main id="main-content">
        {/* Hero */}
        <section style={{ background: "var(--brand-gradient)", padding: "64px 0 56px" }}>
          <div className="container">
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "12px", flexWrap: "wrap" }}>
              <Link href="/" style={{ color: "rgba(255,255,255,0.7)", fontSize: "14px", textDecoration: "none" }}>Home</Link>
              <span style={{ color: "rgba(255,255,255,0.5)", fontSize: "14px" }}>/</span>
              <Link href="/services/" style={{ color: "rgba(255,255,255,0.7)", fontSize: "14px", textDecoration: "none" }}>Services</Link>
              <span style={{ color: "rgba(255,255,255,0.5)", fontSize: "14px" }}>/</span>
              <span style={{ color: "#fff", fontSize: "14px" }}>Miqat Transfer</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "20px" }}>
              <div style={{ width: "56px", height: "56px", backgroundColor: "rgba(255,255,255,0.15)", borderRadius: "12px", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <Compass size={28} color="#fff" />
              </div>
              <h1 style={{ color: "#fff", fontSize: "40px", fontWeight: "700" }}>Miqat Transfer Service</h1>
            </div>
            <p style={{ color: "rgba(255,255,255,0.85)", fontSize: "18px", maxWidth: "640px", lineHeight: "1.75" }}>
              We provide a Miqat stop at Dhul Hulaifah (Abyar Ali) on the Madinah to Makkah route. Tell us when you book that you
              want it, and ask us whether there is a charge.
            </p>
            <div style={{ display: "flex", gap: "12px", marginTop: "28px", flexWrap: "wrap" }}>
              <a href="https://wa.me/966598947503" target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: "8px", backgroundColor: "#16866B", color: "#fff", fontSize: "15px", fontWeight: "600", padding: "12px 28px", borderRadius: "4px", textDecoration: "none" }}>
                <WhatsAppIcon size={17} /> Ask on WhatsApp
              </a>
              <Link href="/book-online/" style={{ display: "inline-flex", alignItems: "center", gap: "8px", backgroundColor: "rgba(255,255,255,0.15)", color: "#fff", fontSize: "15px", fontWeight: "500", padding: "12px 28px", borderRadius: "42px", textDecoration: "none", border: "1px solid rgba(255,255,255,0.4)" }}>
                Book Online <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </section>

        {/* Miqat points */}
        <section className="section-padding">
          <div className="container">
            <h2 style={{ textAlign: "center", marginBottom: "14px" }}>The Five Miqat Points</h2>
            <p style={{ fontSize: "16px", color: "#5B6472", textAlign: "center", maxWidth: "620px", margin: "0 auto 48px" }}>
              This list is general information, not a list of places we serve. We provide a Miqat stop at Dhul Hulaifah (Abyar Ali) on the Madinah to Makkah route. For other routes, ask us before you book.
            </p>
            <div className="rg-3" style={{ display: "grid", gap: "24px" }}>
              {miqatPoints.map(({ name, desc }) => (
                <div key={name} style={{ display: "flex", gap: "14px", padding: "20px", border: "1px solid #E7E9EE", borderRadius: "8px", backgroundColor: "#fff" }}>
                  <Compass size={20} color="#1E73BE" style={{ flexShrink: 0, marginTop: "2px" }} />
                  <div>
                    <div style={{ fontSize: "16px", fontWeight: "600", color: "#14141A", marginBottom: "4px" }}>{name}</div>
                    <p style={{ fontSize: "13.5px", color: "#5B6472", lineHeight: "1.6" }}>{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features */}
        <section style={{ backgroundColor: "#F6F7F9", borderTop: "1px solid #E7E9EE", padding: "64px 0" }}>
          <div className="container">
            <h2 style={{ textAlign: "center", marginBottom: "48px" }}>Before You Book</h2>
            <div className="rg-3" style={{ display: "grid", gap: "24px" }}>
              {[
                { title: "Madinah to Makkah", desc: "A Miqat stop at Dhul Hulaifah (Abyar Ali) is available on this route. Tell us when you book that you want it." },
                { title: "Other Routes", desc: "Ask us before you book whether a stop can be arranged." },
                { title: "Jeddah Airport to Makkah", desc: "This is a direct transfer. A Miqat stop is not offered on it." },
                { title: "Passengers and Luggage", desc: "Send the number of passengers and bags so we can suggest a vehicle." },
                { title: "Price Agreed First", desc: "We confirm the fare, and any charge for a stop, before you book." },
                { title: "24/7 Booking Enquiries", desc: "Send your enquiry on WhatsApp at any hour and tell us your itinerary." },
              ].map(({ title, desc }) => (
                <div key={title} style={{ display: "flex", gap: "14px" }}>
                  <CheckCircle size={20} color="#1E73BE" style={{ flexShrink: 0, marginTop: "2px" }} />
                  <div>
                    <div style={{ fontSize: "16px", fontWeight: "600", color: "#14141A", marginBottom: "6px" }}>{title}</div>
                    <p style={{ fontSize: "14px", color: "#5B6472", lineHeight: "1.65" }}>{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="section-padding">
          <div className="container" style={{ maxWidth: "760px", margin: "0 auto" }}>
            <h2 style={{ textAlign: "center", marginBottom: "48px" }}>Frequently Asked Questions</h2>
            {faqs.map(({ q, a }) => (
              <div key={q} style={{ marginBottom: "28px", paddingBottom: "28px", borderBottom: "1px solid #E7E9EE" }}>
                <h3 style={{ fontSize: "17px", color: "#14141A", marginBottom: "10px" }}>{q}</h3>
                <p style={{ fontSize: "15px", color: "#5B6472", lineHeight: "1.7" }}>{a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section style={{ background: "var(--brand-gradient)", padding: "56px 0" }}>
          <div className="container" style={{ textAlign: "center" }}>
            <h2 style={{ color: "#fff", marginBottom: "16px" }}>Book a Miqat Stop</h2>
            <p style={{ color: "rgba(255,255,255,0.85)", fontSize: "17px", marginBottom: "32px" }}>Tell us your travel route on WhatsApp and we will confirm the fare and whether there is a charge for the stop.</p>
            <a href="https://wa.me/966598947503" target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: "8px", backgroundColor: "#fff", color: "#1E73BE", fontSize: "16px", fontWeight: "700", padding: "14px 40px", borderRadius: "42px", textDecoration: "none" }}>
              <WhatsAppIcon size={18} /> +966 59 894 7503
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
