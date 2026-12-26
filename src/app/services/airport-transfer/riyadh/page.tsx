import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import { Plane, CheckCircle, ArrowRight } from "lucide-react";
import AirportPlanner from "@/components/AirportPlanner";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { ServiceSchema, BreadcrumbSchema, FAQSchema } from "@/components/JsonLd";

export const metadata: Metadata = buildMetadata({
  title: "Riyadh Airport Taxi — Private Transfers",
  description:
    "Private taxi from Riyadh Airport to your hotel or destination in the city. Fixed price, WhatsApp enquiries 24/7. Book on WhatsApp +966 59 894 7503.",
  path: "/services/airport-transfer/riyadh/",
  keywords: [
    "riyadh airport taxi",
    "riyadh airport transfer",
    "private taxi riyadh",
    "riyadh airport pickup",
  ],
});

const faqs = [
  { q: "Do you provide taxi service from Riyadh Airport?", a: "Yes. We provide private transfers from Riyadh Airport to your hotel or destination in the city. WhatsApp us your flight details and passenger count for a fixed quote." },
  { q: "How do I book a Riyadh Airport transfer?", a: "WhatsApp us at +966 59 894 7503 with your flight number, arrival date, number of passengers and destination. Contact us for booking confirmation." },
  { q: "What vehicles are available in Riyadh?", a: "We offer the same fleet available across our other cities — from a 4-seater sedan to an 18-seater coaster — depending on your group size." },
  { q: "Are your Riyadh Airport prices fixed?", a: "Yes. We agree the price with you upfront on WhatsApp before booking — no meters, no hidden charges." },
  { q: "Which vehicle should I book for my group and luggage?", a: "The Toyota Camry takes 4 passengers and 2 bags, the Hyundai Staria 7 passengers and 8 bags, the GMC Yukon 7 passengers and 4 bags, the Toyota Hiace 11 passengers and 12 bags, and the Toyota Coaster 18 passengers and 20 bags. Tell us how many people and bags you have and we recommend the right one." },
  { q: "Can you take me from Riyadh Airport to another city?", a: "Yes. Longer transfers, for example to Jeddah, Makkah or Dammam, are arranged on request. Tell us your destination, date and group size and we confirm the fare on WhatsApp." },
  { q: "Can I travel from Riyadh to Bahrain, Qatar, Kuwait or the UAE?", a: "Cross-border transfers are arranged on request. Send passport details early and tell us your date and group size, and we confirm the details with you on WhatsApp." },
  { q: "What should I send when I book a Riyadh Airport pickup?", a: "Your flight number, airline and arrival time, the hotel or address you are going to, the number of passengers and the number of bags. If you know your terminal, include it. We confirm the pickup point with you on WhatsApp." },
];

export default function RiyadhAirportTransferPage() {
  return (
    <>
      <ServiceSchema
        name="Riyadh Airport Taxi"
        description="Private taxi transfers from Riyadh Airport to hotels and destinations across the city."
        url="/services/airport-transfer/riyadh/"
      />
      <BreadcrumbSchema items={[
        { name: "Home", url: "/" },
        { name: "Services", url: "/services/" },
        { name: "Airport Transfer", url: "/services/airport-transfer/" },
        { name: "Riyadh Airport", url: "/services/airport-transfer/riyadh/" },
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
              <span style={{ color: "#fff", fontSize: "14px" }}>Riyadh Airport</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "20px" }}>
              <div style={{ width: "56px", height: "56px", backgroundColor: "rgba(255,255,255,0.15)", borderRadius: "12px", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <Plane size={28} color="#fff" />
              </div>
              <h1 style={{ color: "#fff", fontSize: "40px", fontWeight: "700" }}>Riyadh Airport Taxi</h1>
            </div>
            <p style={{ color: "rgba(255,255,255,0.85)", fontSize: "18px", maxWidth: "640px", lineHeight: "1.75" }}>
              Private transfers from Riyadh Airport to your hotel or destination in the city.
              Fixed price, WhatsApp enquiries 24/7.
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

        {/* Getting from the airport */}
        <section className="section-padding" style={{ paddingBottom: "0" }}>
          <div className="container" style={{ maxWidth: "820px" }}>
            <h2 style={{ marginBottom: "16px" }}>From Riyadh Airport to Your Hotel or Office</h2>
            <p style={{ fontSize: "16px", color: "#5B6472", lineHeight: 1.75, marginBottom: "14px" }}>
              Riyadh is served by King Khalid International Airport (RUH), which lies north of the city centre. How long the drive takes depends on the district you are going to and the time of day, so allow extra time at rush hours.
            </p>
            <p style={{ fontSize: "16px", color: "#5B6472", lineHeight: 1.75, margin: 0 }}>
              The same private pickup suits business travellers, families and groups. Tell us the hotel, office or home address, and how many passengers and bags you have, and we recommend a vehicle. For city days beyond the airport run, see our <Link href="/locations/riyadh/" style={{ color: "#1E73BE", fontWeight: 600, textDecoration: "underline" }}>taxi service in Riyadh</Link>.
            </p>
          </div>
        </section>

        {/* Features */}
        <section className="section-padding">
          <div className="container">
            <h2 style={{ textAlign: "center", marginBottom: "48px" }}>What is Included</h2>
            <div className="rg-3" style={{ display: "grid", gap: "24px" }}>
              {[
                { title: "Flight Number on Booking", desc: "Send your flight number and arrival time when you book, and message us on WhatsApp if the time changes." },
                { title: "Arrivals Pickup", desc: "We confirm your airport pickup point with you when you book." },
                { title: "24/7 Booking Enquiries", desc: "Send your flight details on WhatsApp at any hour. We confirm availability for your arrival time." },
                { title: "All Vehicle Sizes", desc: "From a solo traveller to a group of 18 — we have the right vehicle for you." },
                { title: "Direct Route", desc: "No unnecessary stops or detours. We take you directly to your destination." },
                { title: "Fixed Price", desc: "Price agreed upfront on WhatsApp before booking. No meters, no surprises." },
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
          airport="Riyadh Airport (RUH)"
          intro="Many travellers continue beyond the city after landing in Riyadh. These longer and cross-border journeys are arranged privately, and each page has the distance, travel time and practical advice."
          transfers={[
            { title: "Riyadh to Jeddah", href: "/routes/riyadh-to-jeddah/", detail: "A private road transfer of about 950 km and 9–10 hours. Plan prayer and rest stops, or an overnight break." },
            { title: "Riyadh to Makkah", href: "/routes/riyadh-to-makkah/", detail: "About 870 km and 8–9 hours by road, for Umrah travellers and families who prefer a private car." },
            { title: "Riyadh to Doha, Qatar", href: "/routes/riyadh-to-doha/", detail: "About 700–800 km and 7–9 hours plus the border. Arranged on request; send passport details early." },
            { title: "Riyadh to Bahrain", href: "/routes/riyadh-to-bahrain/", detail: "About 480–520 km and 5–6 hours plus the border. Arranged on request." },
          ]}
          tipsHeading="What to Send Us"
          tips={[
            "Flight number, airline and arrival time.",
            "The hotel, office or home address in Riyadh.",
            "Number of passengers and bags.",
            "For a longer or cross-border trip: your destination and date, and passport details early.",
          ]}
          guides={[
            { label: "Riyadh to Makkah transfer guide", href: "/blog/riyadh-to-makkah-transfer-guide/" },
            { label: "Riyadh to Dammam private taxi guide", href: "/blog/riyadh-to-dammam-taxi-guide/" },
            { label: "Long-distance private taxi travel in Saudi Arabia", href: "/blog/long-distance-private-taxi-saudi-arabia/" },
            { label: "Riyadh to Qatar chauffeur service guide", href: "/blog/riyadh-to-qatar-chauffeur-service-guide/" },
          ]}
        />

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

        {/* CTA */}
        <section style={{ background: "var(--brand-gradient)", padding: "56px 0" }}>
          <div className="container" style={{ textAlign: "center" }}>
            <h2 style={{ color: "#fff", marginBottom: "16px" }}>Book Your Riyadh Airport Transfer</h2>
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
