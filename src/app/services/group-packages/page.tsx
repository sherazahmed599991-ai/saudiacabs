import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import { Users, CheckCircle, ArrowRight } from "lucide-react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { ServiceSchema, BreadcrumbSchema, FAQSchema } from "@/components/JsonLd";

export const metadata: Metadata = buildMetadata({
  title: "Private Transport for Umrah Families & Groups",
  description:
    "Umrah transport for families and large groups in Makkah & Madinah. Toyota Hiace (11 seats) and Coaster (18 seats). Book on WhatsApp +966 59 894 7503.",
  path: "/services/group-packages/",
  keywords: [
    "group umrah transport",
    "umrah group package makkah",
    "family umrah transport saudi arabia",
    "large group umrah vehicle",
    "coaster hire makkah",
    "hiace hire madinah",
    "group ziyarat tour",
    "umrah family package transport",
    "group transport makkah madinah",
  ],
});

const vehicles = [
  { name: "Toyota Hiace", seats: "11 Seater · 12 bags", best: "Medium groups & families", icon: "🚐" },
  { name: "Toyota Coaster", seats: "18 Seater · 20 bags", best: "Large groups & tour parties", icon: "🚌" },
  { name: "Multiple Vehicles", seats: "19+ Passengers", best: "Very large groups (convoy)", icon: "🚐🚐" },
];

const faqs = [
  { q: "What vehicles do you have for group Umrah transport?", a: "For groups we have Toyota Hiace (11 seats) and Toyota Coaster (18 seats). For groups larger than 18, we arrange multiple vehicles." },
  { q: "Can I get a quote for my group?", a: "Yes. Group rates are quoted on request. Send your group size, dates and route on WhatsApp and we will reply with a quote." },
  { q: "Can a group get a dedicated vehicle for the entire Umrah stay?", a: "Yes. We offer dedicated vehicle packages where the same vehicle and driver are assigned to your group for the duration of your stay in Makkah or Madinah." },
  { q: "Can you help plan the schedule for a group?", a: "Send your group size, dates and route on WhatsApp and we will help plan the vehicles and timings." },
  { q: "Can you arrange both Makkah and Madinah transport for a group?", a: "Yes. We handle the full journey — airport pickup in Jeddah, Ziyarat in Makkah, intercity transfer to Madinah, Ziyarat in Madinah, and departure from Madinah airport. Ziyarat is a separate service with a separate charge." },
];

export default function GroupPackagesPage() {
  return (
    <>
      <ServiceSchema
        name="Group Umrah Transport Packages"
        description="Group Umrah transport for families and large parties in Makkah and Madinah. Toyota Hiace and Coaster available."
        url="/services/group-packages/"
      />
      <BreadcrumbSchema items={[
        { name: "Home", url: "/" },
        { name: "Services", url: "/services/" },
        { name: "Group Packages", url: "/services/group-packages/" },
      ]} />
      <FAQSchema faqs={faqs} />
      <Header />
      <main id="main-content">
        <section style={{ background: "var(--brand-gradient)", padding: "64px 0 56px" }}>
          <div className="container">
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "12px", flexWrap: "wrap" }}>
              <Link href="/" style={{ color: "rgba(255,255,255,0.7)", fontSize: "14px", textDecoration: "none" }}>Home</Link>
              <span style={{ color: "rgba(255,255,255,0.5)", fontSize: "14px" }}>/</span>
              <Link href="/services/" style={{ color: "rgba(255,255,255,0.7)", fontSize: "14px", textDecoration: "none" }}>Services</Link>
              <span style={{ color: "rgba(255,255,255,0.5)", fontSize: "14px" }}>/</span>
              <span style={{ color: "#fff", fontSize: "14px" }}>Group Packages</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "20px" }}>
              <div style={{ width: "56px", height: "56px", backgroundColor: "rgba(255,255,255,0.15)", borderRadius: "12px", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <Users size={28} color="#fff" />
              </div>
              <h1 style={{ color: "#fff", fontSize: "40px", fontWeight: "700" }}>Umrah Transport for Families &amp; Groups</h1>
            </div>
            <p style={{ color: "rgba(255,255,255,0.85)", fontSize: "18px", maxWidth: "640px", lineHeight: "1.75" }}>
              Special transport packages for <strong style={{ color: "#fff" }}>families and large groups</strong> — airport pickup and intercity transfers, with Ziyarat tours as a separate service.
            </p>
            <div style={{ display: "flex", gap: "12px", marginTop: "28px", flexWrap: "wrap" }}>
              <a href="https://wa.me/966598947503" target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: "8px", backgroundColor: "#16866B", color: "#fff", fontSize: "15px", fontWeight: "600", padding: "12px 28px", borderRadius: "42px", textDecoration: "none" }}>
                <WhatsAppIcon size={17} /> Get Group Quote
              </a>
              <Link href="/fleet/" style={{ display: "inline-flex", alignItems: "center", gap: "8px", backgroundColor: "rgba(255,255,255,0.15)", color: "#fff", fontSize: "15px", fontWeight: "500", padding: "12px 28px", borderRadius: "42px", textDecoration: "none", border: "1px solid rgba(255,255,255,0.4)" }}>
                View Fleet <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </section>

        {/* Vehicles */}
        <section className="section-padding">
          <div className="container">
            <h2 style={{ textAlign: "center", marginBottom: "48px" }}>Group Vehicles</h2>
            <div className="rg-3" style={{ display: "grid", gap: "24px", marginBottom: "56px" }}>
              {vehicles.map((v) => (
                <div key={v.name} style={{ backgroundColor: "#fff", border: "1px solid #E7E9EE", borderRadius: "8px", padding: "32px 28px", textAlign: "center" }}>
                  <div style={{ fontSize: "40px", marginBottom: "16px" }}>{v.icon}</div>
                  <h3 style={{ fontSize: "20px", color: "#14141A", marginBottom: "8px" }}>{v.name}</h3>
                  <div style={{ fontSize: "15px", fontWeight: "600", color: "#1E73BE", marginBottom: "8px" }}>{v.seats}</div>
                  <p style={{ fontSize: "14px", color: "#5B6472" }}>Best for: {v.best}</p>
                </div>
              ))}
            </div>

            <h2 style={{ marginBottom: "32px", textAlign: "center" }}>Services Available for Groups</h2>
            <div className="rg-3" style={{ display: "grid", gap: "24px" }}>
              {[
                { title: "Airport Pickup", desc: "Group pickup from Jeddah KAIA or Madinah MED on arrival." },
                { title: "Ziyarat Tours", desc: "Group Ziyarat in Makkah and Madinah: a separate service with a separate charge." },
                { title: "Makkah–Madinah Transfer", desc: "Intercity transfer for the whole group in one or more vehicles." },
                { title: "Dedicated Vehicle", desc: "Vehicle assigned exclusively to your group for the whole stay." },
                { title: "Group Quotes", desc: "Tell us your group size, dates and route and we send a quote for the whole group." },
                { title: "Trip Planning", desc: "Share your dates and route on WhatsApp and we help plan vehicles and timings." },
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
        <section style={{ backgroundColor: "#F6F7F9", borderTop: "1px solid #E7E9EE", padding: "64px 0" }}>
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

        <section style={{ background: "var(--brand-gradient)", padding: "56px 0" }}>
          <div className="container" style={{ textAlign: "center" }}>
            <h2 style={{ color: "#fff", marginBottom: "16px" }}>Get a Group Quote</h2>
            <p style={{ color: "rgba(255,255,255,0.85)", fontSize: "17px", marginBottom: "32px" }}>Tell us your group size, travel dates and services needed — we will send you a custom quote.</p>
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
