import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import BookFromAbroad from "@/components/BookFromAbroad";
import { Plane, CheckCircle, ArrowRight, MapPin, Landmark, Mountain } from "lucide-react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { ServiceSchema, BreadcrumbSchema, FAQSchema } from "@/components/JsonLd";

export const metadata: Metadata = buildMetadata({
  title: "Saudi Arabia Airport Transfer",
  description:
    "Private airport transfer in Saudi Arabia: Jeddah, Madinah, Riyadh, Dammam, AlUla, Taif. Book before you fly, on WhatsApp +966 59 894 7503.",
  path: "/services/airport-transfer/",
  keywords: [
    "airport transfer saudi arabia",
    "jeddah airport to makkah transfer",
    "madinah airport transfer",
    "riyadh airport taxi",
    "dammam airport taxi",
    "alula airport taxi",
    "taif airport taxi",
    "umrah airport pickup",
    "umrah arrival transfer",
  ],
});

const airports = [
  { Icon: Plane, name: "Jeddah Airport (KAIA)", desc: "Transfers to Makkah and Madinah", href: "/services/airport-transfer/jeddah/" },
  { Icon: Plane, name: "Madinah Airport (MED)", desc: "Transfers to Madinah city and Makkah", href: "/services/airport-transfer/madinah/" },
  { Icon: Landmark, name: "Riyadh Airport (RUH)", desc: "City transfers and long-distance rides", href: "/services/airport-transfer/riyadh/" },
  { Icon: Plane, name: "Dammam Airport (DMM)", desc: "Airport pickup, drop-off and rides to Riyadh", href: "/services/airport-transfer/dammam/" },
  { Icon: Mountain, name: "AlUla Airport", desc: "Private city transfers", href: "/services/airport-transfer/alula/" },
  { Icon: MapPin, name: "Taif Airport", desc: "Private city transfers", href: "/services/airport-transfer/taif/" },
];

const faqs = [
  { q: "Which airports do you serve?", a: "We provide private transfers from Jeddah (KAIA), Madinah (MED), Riyadh (RUH), Dammam (DMM), AlUla and Taif airports. See each airport's page for its specific routes and journey times." },
  { q: "Do you provide airport transfer from Jeddah Airport (KAIA) to Makkah?", a: "Yes. We provide airport transfers, with booking enquiries open 24/7, from King Abdulaziz International Airport (KAIA) in Jeddah directly to your hotel in Makkah. The journey typically takes 1–1.5 hours depending on traffic." },
  { q: "Do you pick up from Madinah Airport (MED)?", a: "Yes. We offer transfers from Prince Mohammad Bin Abdulaziz Airport (MED) in Madinah directly to your hotel in Madinah city. Journey time is approximately 30–45 minutes." },
  { q: "What happens if my flight is delayed?", a: "Send us your flight number when you book and message us on WhatsApp if your arrival time changes. Waiting arrangements are agreed with your booking." },
  { q: "How do I book an airport transfer?", a: "Simply WhatsApp us at +966 59 894 7503 with your flight number, arrival date, number of passengers, and hotel name. Contact us for booking confirmation." },
  { q: "How will I find my driver at the airport?", a: "We confirm the pickup point with you on WhatsApp when you book. Send your flight number and tell us if your arrival time changes." },
];

export default function AirportTransferPage() {
  return (
    <>
      <ServiceSchema
        name="Airport Transfers in Saudi Arabia"
        description="Private airport transfers from Jeddah, Madinah, Riyadh, Dammam, AlUla and Taif airports for Umrah pilgrims and travellers."
        url="/services/airport-transfer/"
      />
      <BreadcrumbSchema items={[
        { name: "Home", url: "/" },
        { name: "Services", url: "/services/" },
        { name: "Airport Transfer", url: "/services/airport-transfer/" },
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
              <span style={{ color: "#fff", fontSize: "14px" }}>Airport Transfer</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "20px" }}>
              <div style={{ width: "56px", height: "56px", backgroundColor: "rgba(255,255,255,0.15)", borderRadius: "12px", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <Plane size={28} color="#fff" />
              </div>
              <h1 style={{ color: "#fff", fontSize: "40px", fontWeight: "700" }}>Airport Transfers in Saudi Arabia</h1>
            </div>
            <p style={{ color: "rgba(255,255,255,0.85)", fontSize: "18px", maxWidth: "640px", lineHeight: "1.75" }}>
              Private airport pickups across <strong style={{ color: "#fff" }}>Jeddah, Madinah, Riyadh, Dammam, AlUla and Taif</strong>.
              All vehicle sizes.
            </p>
            <div style={{ display: "flex", gap: "12px", marginTop: "28px", flexWrap: "wrap" }}>
              <a href="https://wa.me/966598947503" target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: "8px", backgroundColor: "#16866B", color: "#fff", fontSize: "15px", fontWeight: "600", padding: "12px 28px", borderRadius: "4px", textDecoration: "none" }}>
                <WhatsAppIcon size={17} /> Book on WhatsApp
              </a>
              <Link href="/book-online/" style={{ display: "inline-flex", alignItems: "center", gap: "8px", backgroundColor: "rgba(255,255,255,0.15)", color: "#fff", fontSize: "15px", fontWeight: "500", padding: "12px 28px", borderRadius: "42px", textDecoration: "none", border: "1px solid rgba(255,255,255,0.4)" }}>
                Book Online <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </section>

        {/* Airports */}
        <section className="section-padding">
          <div className="container">
            <h2 style={{ textAlign: "center", marginBottom: "14px" }}>Choose Your Airport</h2>
            <p style={{ fontSize: "16px", color: "#5B6472", textAlign: "center", maxWidth: "560px", margin: "0 auto 48px" }}>
              Each airport page has its own routes, journey times and FAQs.
            </p>
            <div className="rg-3" style={{ display: "grid", gap: "24px" }}>
              {airports.map(({ Icon, name, desc, href }) => (
                <Link key={name} href={href} style={{ backgroundColor: "#fff", border: "1px solid #E7E9EE", borderRadius: "8px", padding: "28px 24px", textDecoration: "none", display: "block" }}>
                  <div style={{ width: "48px", height: "48px", backgroundColor: "#EEF1FF", borderRadius: "10px", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "16px" }}>
                    <Icon size={24} color="#1E73BE" />
                  </div>
                  <h3 style={{ fontSize: "17px", color: "#14141A", marginBottom: "6px" }}>{name}</h3>
                  <p style={{ fontSize: "14px", color: "#5B6472", marginBottom: "12px" }}>{desc}</p>
                  <span style={{ fontSize: "14px", color: "#1E73BE", fontWeight: "500", display: "flex", alignItems: "center", gap: "4px" }}>
                    View transfer details <ArrowRight size={14} />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Features */}
        <section style={{ backgroundColor: "#F6F7F9", borderTop: "1px solid #E7E9EE", padding: "64px 0" }}>
          <div className="container">
            <h2 style={{ textAlign: "center", marginBottom: "48px" }}>What is Included</h2>
            <div className="rg-3" style={{ display: "grid", gap: "24px" }}>
              {[
                { title: "Flight Number on Booking", desc: "Send your flight number and arrival time when you book, and message us on WhatsApp if the time changes." },
                { title: "Arrivals Pickup", desc: "We confirm your airport pickup point with you when you book." },
                { title: "24/7 Booking Enquiries", desc: "Send your flight details on WhatsApp at any hour. We confirm availability for your arrival time." },
                { title: "All Vehicle Sizes", desc: "From a solo traveller to a group of 18 — we have the right vehicle for you." },
                { title: "Direct Route", desc: "No unnecessary stops or detours. We take you directly to your hotel." },
                { title: "Fixed Price", desc: "Price agreed upfront before booking. No meters, no surprises at the end." },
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

        <BookFromAbroad />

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
            <h2 style={{ color: "#fff", marginBottom: "16px" }}>Book Your Airport Transfer Now</h2>
            <p style={{ color: "rgba(255,255,255,0.85)", fontSize: "17px", marginBottom: "32px" }}>WhatsApp us your flight details. Contact us for booking confirmation.</p>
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
