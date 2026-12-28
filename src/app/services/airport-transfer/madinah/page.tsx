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
  title: "Madinah Airport Taxi | Private Transfer",
  description:
    "Madinah (Medina) Airport taxi: private pickup to your hotel, plus transfers to Makkah. Fixed price, WhatsApp enquiries 24/7. WhatsApp +966 59 894 7503.",
  path: "/services/airport-transfer/madinah/",
  keywords: [
    "madinah airport taxi",
    "MED taxi",
    "prince mohammad bin abdulaziz airport transfer",
    "madinah airport to hotel taxi",
    "madinah airport to makkah taxi",
  ],
});

const routes = [
  { from: "Madinah Airport (MED)", to: "Madinah Al-Munawwarah", time: "30 – 45 minutes", note: "Prince Mohammad Bin Abdulaziz Airport → Madinah hotels" },
  { from: "Madinah Hotels", to: "Madinah Airport (MED)", time: "30 – 45 minutes", note: "Departure transfer with luggage assistance" },
  { from: "Madinah Airport (MED)", to: "Makkah Al-Mukarramah", time: "Approx. 4 hr 30 min", note: "Via Route 15 (Haramain Expressway) — around 450 km" },
];

const faqs = [
  { q: "Do you pick up from Madinah Airport (MED)?", a: "Yes. We offer transfers from Prince Mohammad Bin Abdulaziz Airport (MED) directly to your hotel in Madinah city. Journey time is approximately 30–45 minutes." },
  { q: "Can I go straight from Madinah Airport to Makkah?", a: "Yes. We can take you directly from Madinah Airport to Makkah — around a 4.5 hour drive via the Haramain Expressway — without stopping at a Madinah hotel first, if that suits your itinerary." },
  { q: "What happens if my flight is delayed?", a: "Send us your flight number when you book and message us on WhatsApp if your arrival time changes. Waiting arrangements are agreed with your booking." },
  { q: "How will I find my driver at Madinah Airport?", a: "We confirm the pickup point with you on WhatsApp when you book. Send your flight number and tell us if your arrival time changes." },
  { q: "How do I book a Madinah Airport transfer?", a: "WhatsApp us at +966 59 894 7503 with your flight number, arrival date, number of passengers and destination. Contact us for booking confirmation." },
  { q: "Which vehicle should I book for my group and luggage?", a: "The Toyota Camry takes 4 passengers and 2 bags, the Hyundai Staria 7 passengers and 8 bags, the GMC Yukon 7 passengers and 4 bags, the Toyota Hiace 11 passengers and 12 bags, and the Toyota Coaster 18 passengers and 20 bags. Tell us how many people and bags you have and we recommend the right one." },
  { q: "Can you stop at Dhul Hulaifah (Miqat) on the way to Makkah?", a: "Yes. We provide a Miqat stop at Dhul Hulaifah (Abyar Ali) on the Madinah to Makkah route. Tell us when you book that you want it, and ask us whether there is a charge." },
  { q: "Can I book the airport pickup and my Makkah transfer together?", a: "Yes. You can book the Madinah Airport pickup now and the Madinah to Makkah transfer for the day you leave. Tell us both dates and we arrange them together." },
];

export default function MadinahAirportTransferPage() {
  return (
    <>
      <ServiceSchema
        name="Madinah Airport (MED) Taxi"
        description="Private taxi transfers from Prince Mohammad Bin Abdulaziz Airport (MED) to Madinah city and Makkah for Umrah pilgrims."
        url="/services/airport-transfer/madinah/"
      />
      <BreadcrumbSchema items={[
        { name: "Home", url: "/" },
        { name: "Services", url: "/services/" },
        { name: "Airport Transfer", url: "/services/airport-transfer/" },
        { name: "Madinah Airport", url: "/services/airport-transfer/madinah/" },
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
              <span style={{ color: "#fff", fontSize: "14px" }}>Madinah Airport</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "20px" }}>
              <div style={{ width: "56px", height: "56px", backgroundColor: "rgba(255,255,255,0.15)", borderRadius: "12px", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <Plane size={28} color="#fff" />
              </div>
              <h1 style={{ color: "#fff", fontSize: "40px", fontWeight: "700" }}>Madinah Airport Taxi (MED)</h1>
            </div>
            <p style={{ color: "rgba(255,255,255,0.85)", fontSize: "18px", maxWidth: "640px", lineHeight: "1.75" }}>
              Private transfers from <strong style={{ color: "#fff" }}>Prince Mohammad Bin Abdulaziz Airport</strong> to
              your Madinah hotel, plus intercity transfers on to Makkah. WhatsApp enquiries 24/7.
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
            <h2 style={{ textAlign: "center", marginBottom: "48px" }}>Madinah Airport Transfer Routes</h2>
            <div className="rg-3" style={{ display: "grid", gap: "28px" }}>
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
                { title: "Direct Route", desc: "No unnecessary stops or detours. We take you directly to your destination." },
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
          airport="Madinah Airport (MED)"
          intro="Prince Mohammad Bin Abdulaziz Airport (MED) is close to the city, so most pilgrims go straight to a hotel near Masjid an-Nabawi. These pages cover the journeys that usually follow."
          transfers={[
            { title: "MED to Makkah", href: "/routes/madinah-to-makkah/", detail: "About 450 km and 4–5 hours by road to your Makkah hotel, with a Miqat stop available at Dhul Hulaifah (Abyar Ali)." },
            { title: "Makkah to Madinah", href: "/routes/makkah-to-madinah/", detail: "Coming from Makkah instead? The private hotel-to-hotel transfer, about 450 km and 4–5 hours." },
            { title: "Jeddah Airport to Madinah", href: "/routes/jeddah-airport-to-madinah/", detail: "Landing at Jeddah and starting in Madinah? About 400–430 km and 4–5 hours." },
            { title: "Madinah to Jeddah Airport", href: "/routes/madinah-to-jeddah/", detail: "Flying home from Jeddah? A private transfer of about 400–430 km and 4–5 hours." },
          ]}
          tipsHeading="Before You Land"
          tips={[
            "Send your flight number, airline and arrival time when you book.",
            "Give us your hotel name or area near Masjid an-Nabawi.",
            "If you continue to Makkah, tell us when you book if you want the Miqat stop at Dhul Hulaifah (Abyar Ali).",
            "Tell us how many bags you have so we choose a vehicle with enough room.",
          ]}
          guides={[
            { label: "Madinah Airport transfer guide", href: "/blog/madinah-airport-transfer-guide/" },
            { label: "Dhul Hulaifah Miqat guide", href: "/blog/dhul-hulaifah-miqat-guide/" },
            { label: "Madinah Ziyarat guide", href: "/blog/madinah-ziyarat-guide/" },
            { label: "Where to stay in Madinah", href: "/blog/where-to-stay-in-madinah/" },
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
            <h2 style={{ color: "#fff", marginBottom: "16px" }}>Book Your Madinah Airport Transfer</h2>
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
