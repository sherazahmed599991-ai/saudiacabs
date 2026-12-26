import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import AirportPlanner from "@/components/AirportPlanner";
import BookFromAbroad from "@/components/BookFromAbroad";
import { Plane, CheckCircle, Clock, ArrowRight, MapPin } from "lucide-react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { ServiceSchema, BreadcrumbSchema, FAQSchema } from "@/components/JsonLd";

export const metadata: Metadata = buildMetadata({
  title: "Jeddah Airport Taxi to Makkah & Madinah",
  description:
    "Private taxi between Jeddah Airport (KAIA) and Makkah or Madinah for Umrah pilgrims and families. Book before you travel on WhatsApp +966 59 894 7503.",
  path: "/services/airport-transfer/jeddah/",
  keywords: [
    "jeddah airport taxi",
    "KAIA taxi",
    "jeddah airport to makkah taxi",
    "jeddah airport to madinah taxi",
    "king abdulaziz airport transfer",
    "jeddah airport pickup umrah",
  ],
});

const routes = [
  { from: "Jeddah Airport (KAIA)", to: "Makkah Al-Mukarramah", time: "1 – 1.5 hours", note: "Direct route via Makkah First Ring Rd / Route 40" },
  { from: "Jeddah Airport (KAIA)", to: "Madinah Al-Munawwarah", time: "Approx. 4 hr 10 min", note: "Via Route 15 (Haramain Expressway) — around 410 km" },
  { from: "Makkah Hotels", to: "Jeddah Airport (KAIA)", time: "1 – 1.5 hours", note: "Departure transfer, timed around your flight" },
  { from: "Madinah Hotels", to: "Jeddah Airport (KAIA)", time: "Approx. 4 hr 10 min", note: "Departure transfer with luggage assistance" },
];

const faqs = [
  { q: "Do you provide a taxi from Jeddah Airport to Madinah?", a: "Yes. We provide private transfers directly from King Abdulaziz International Airport (KAIA) in Jeddah to Madinah — around a 4 hour drive via the Haramain Expressway. WhatsApp us your flight details for a fixed quote." },
  { q: "How much does a taxi from Jeddah Airport to Makkah cost?", a: "The fare depends on your vehicle choice and group size. We offer fixed, all-inclusive rates with no hidden charges — WhatsApp us for a quote." },
  { q: "What happens if my flight is delayed?", a: "Send us your flight number when you book and message us on WhatsApp if your arrival time changes. Waiting arrangements are agreed with your booking." },
  { q: "How will I find my driver at Jeddah Airport?", a: "We confirm the pickup point with you on WhatsApp when you book. Send your flight number and tell us if your arrival time changes." },
  { q: "How do I book a Jeddah Airport transfer?", a: "WhatsApp us at +966 59 894 7503 with your flight number, arrival date, number of passengers and destination. Contact us for booking confirmation." },
  { q: "Which vehicle should I book for my group and luggage?", a: "The Toyota Camry takes 4 passengers and 2 bags, the Hyundai Staria 7 passengers and 8 bags, the GMC Yukon 7 passengers and 4 bags, the Toyota Hiace 11 passengers and 12 bags, and the Toyota Coaster 18 passengers and 20 bags. Tell us how many people and bags you have and we recommend the right one." },
  { q: "Can I stop to enter Ihram on the way to Makkah?", a: "Yes. Tell us when you book and we plan the stop into the journey, so the driver knows before you land." },
  { q: "Can I book my return transfer to Jeddah Airport at the same time?", a: "Yes. Tell us your departure flight time and where you are staying in Makkah, Madinah or Jeddah, and we schedule the pickup so you reach the airport with time to spare." },
];

export default function JeddahAirportTransferPage() {
  return (
    <>
      <ServiceSchema
        name="Jeddah Airport (KAIA) Taxi"
        description="Private taxi transfers from Jeddah King Abdulaziz International Airport (KAIA) to Makkah and Madinah for Umrah pilgrims."
        url="/services/airport-transfer/jeddah/"
      />
      <BreadcrumbSchema items={[
        { name: "Home", url: "/" },
        { name: "Services", url: "/services/" },
        { name: "Airport Transfer", url: "/services/airport-transfer/" },
        { name: "Jeddah Airport", url: "/services/airport-transfer/jeddah/" },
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
              <Link href="/services/airport-transfer/" style={{ color: "rgba(255,255,255,0.7)", fontSize: "14px", textDecoration: "none" }}>Airport Transfer</Link>
              <span style={{ color: "rgba(255,255,255,0.5)", fontSize: "14px" }}>/</span>
              <span style={{ color: "#fff", fontSize: "14px" }}>Jeddah Airport</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "20px" }}>
              <div style={{ width: "56px", height: "56px", backgroundColor: "rgba(255,255,255,0.15)", borderRadius: "12px", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <Plane size={28} color="#fff" />
              </div>
              <h1 style={{ color: "#fff", fontSize: "40px", fontWeight: "700" }}>Jeddah Airport (KAIA) Taxi</h1>
            </div>
            <p style={{ color: "rgba(255,255,255,0.85)", fontSize: "18px", maxWidth: "640px", lineHeight: "1.75" }}>
              Private transfers from <strong style={{ color: "#fff" }}>King Abdulaziz International Airport</strong> to
              Makkah and Madinah. All vehicle sizes, WhatsApp enquiries 24/7.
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

        {/* Routes */}
        <section className="section-padding">
          <div className="container">
            <h2 style={{ textAlign: "center", marginBottom: "48px" }}>Jeddah Airport Transfer Routes</h2>
            <div className="rg-2" style={{ display: "grid", gap: "28px" }}>
              {routes.map((r, i) => (
                <div key={i} style={{ backgroundColor: "#fff", border: "1px solid #E7E9EE", borderRadius: "8px", padding: "28px 24px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "16px" }}>
                    <MapPin size={20} color="#1E73BE" />
                    <div style={{ fontSize: "16px", fontWeight: "600", color: "#14141A" }}>{r.from}</div>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "16px" }}>
                    <ArrowRight size={20} color="#5B6472" />
                    <div style={{ fontSize: "16px", fontWeight: "600", color: "#14141A" }}>{r.to}</div>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "10px" }}>
                    <Clock size={15} color="#5B6472" />
                    <span style={{ fontSize: "14px", color: "#5B6472" }}>Travel time: {r.time}</span>
                  </div>
                  <p style={{ fontSize: "13px", color: "#5B6472" }}>{r.note}</p>
                </div>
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

        <AirportPlanner
          airport="Jeddah Airport (KAIA)"
          intro="King Abdulaziz International Airport (KAIA) is a common arrival point for Umrah travellers. Each journey below has its own page with the distance, travel time, route advice and booking details."
          transfers={[
            { title: "KAIA to Makkah", href: "/routes/jeddah-airport-to-makkah/", detail: "About 80–95 km and 60–90 minutes to your Makkah hotel, with an optional stop to enter Ihram if you tell us when you book." },
            { title: "KAIA to Madinah", href: "/routes/jeddah-airport-to-madinah/", detail: "About 400–430 km and 4–5 hours with prayer stops. Suits travellers who start their trip in Madinah." },
            { title: "Makkah hotel to KAIA", href: "/routes/makkah-to-jeddah-airport/", detail: "A departure transfer timed around your flight, about 80–95 km and 60–90 minutes." },
            { title: "Jeddah hotel to KAIA", href: "/routes/jeddah-hotel-to-jeddah-airport/", detail: "Leaving from a hotel or home in Jeddah? A private pickup to the airport, about 30–60 minutes." },
          ]}
          tipsHeading="Before You Land"
          tips={[
            "Send your flight number, airline and arrival time when you book.",
            "Allow extra time at immigration and baggage claim, especially in Ramadan and the Hajj season.",
            "Give us your hotel name and area in Makkah or Madinah so the driver knows where to go.",
            "If your flight time changes, message us on WhatsApp.",
          ]}
          guides={[
            { label: "Jeddah Airport to Makkah transfer guide", href: "/blog/jeddah-airport-to-makkah-transfer-guide/" },
            { label: "Jeddah hotel to Jeddah Airport guide", href: "/blog/jeddah-hotel-to-jeddah-airport-transfer-guide/" },
            { label: "Umrah step-by-step guide for first-timers", href: "/blog/umrah-step-by-step-guide/" },
            { label: "Makkah to Madinah by road guide", href: "/blog/makkah-to-madinah-by-road-guide/" },
          ]}
        />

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
            <h2 style={{ color: "#fff", marginBottom: "16px" }}>Book Your Jeddah Airport Transfer</h2>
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
