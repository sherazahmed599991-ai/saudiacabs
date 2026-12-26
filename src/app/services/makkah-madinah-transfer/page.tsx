import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import { ArrowLeftRight, CheckCircle, ArrowRight, Clock } from "lucide-react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { ServiceSchema, BreadcrumbSchema, FAQSchema } from "@/components/JsonLd";
import { RouteOfferBanner } from "@/components/offers/OfferBanner";
import { offerFor } from "@/lib/offers";

export const metadata: Metadata = buildMetadata({
  title: "Makkah to Madinah Private Transfer",
  description:
    "Makkah to Madinah private transfer (Makkah Madina taxi), both directions, 4–5 hours, 1 to 18 passengers. Book before you travel: WhatsApp +966 59 894 7503.",
  path: "/services/makkah-madinah-transfer/",
  keywords: [
    "makkah to madinah transfer",
    "madinah to makkah transfer",
    "makkah madinah transport",
    "intercity umrah transfer",
    "makkah madinah private car",
    "umrah intercity transport saudi arabia",
    "makkah madinah bus alternative",
    "private transfer makkah madinah",
  ],
});

const faqs = [
  { q: "How long does it take to travel from Makkah to Madinah?", a: "The journey from Makkah to Madinah takes approximately 4–5 hours by road depending on traffic. We take the most direct route with no unnecessary stops." },
  { q: "Do you offer direct transfer without stops?", a: "Yes. All our Makkah–Madinah transfers are direct private transfers. We only stop if you request it." },
  { q: "Can you pick me up from my hotel in Makkah?", a: "Yes. We pick up and drop off directly at your hotel or accommodation in both Makkah and Madinah." },
  { q: "What vehicles are available for Makkah–Madinah transfer?", a: "We offer Toyota Camry (4 seats), Hyundai Staria (7 seats), GMC Yukon (7 seats), Toyota Hiace (11 seats), and Toyota Coaster (18 seats)." },
  { q: "How do I book a Makkah to Madinah transfer?", a: "WhatsApp us at +966 59 894 7503 with your travel date, pickup location, number of passengers, and preferred vehicle. We will confirm and provide a fixed price." },
];

export default function MakkahMadinahTransferPage() {
  return (
    <>
      <ServiceSchema
        name="Makkah to Madinah Intercity Transfer"
        description="Private direct transfer between Makkah and Madinah for Umrah pilgrims. 4–5 hour journey with AC vehicles for 1 to 18 passengers."
        url="/services/makkah-madinah-transfer/"
      />
      <BreadcrumbSchema items={[
        { name: "Home", url: "/" },
        { name: "Services", url: "/services/" },
        { name: "Makkah–Madinah Transfer", url: "/services/makkah-madinah-transfer/" },
      ]} />
      <FAQSchema faqs={faqs} />
      <Header />
      <main id="main-content">
        {offerFor("makkah-to-madinah") && <RouteOfferBanner offer={offerFor("makkah-to-madinah")!} title="Makkah ↔ Madinah" />}
        <section style={{ background: "var(--brand-gradient)", padding: "64px 0 56px" }}>
          <div className="container">
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "12px", flexWrap: "wrap" }}>
              <Link href="/" style={{ color: "rgba(255,255,255,0.7)", fontSize: "14px", textDecoration: "none" }}>Home</Link>
              <span style={{ color: "rgba(255,255,255,0.5)", fontSize: "14px" }}>/</span>
              <Link href="/services/" style={{ color: "rgba(255,255,255,0.7)", fontSize: "14px", textDecoration: "none" }}>Services</Link>
              <span style={{ color: "rgba(255,255,255,0.5)", fontSize: "14px" }}>/</span>
              <span style={{ color: "#fff", fontSize: "14px" }}>Makkah–Madinah Transfer</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "20px" }}>
              <div style={{ width: "56px", height: "56px", backgroundColor: "rgba(255,255,255,0.15)", borderRadius: "12px", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <ArrowLeftRight size={28} color="#fff" />
              </div>
              <h1 style={{ color: "#fff", fontSize: "40px", fontWeight: "700" }}>Makkah Madina Taxi — Makkah ↔ Madinah Transfer</h1>
            </div>
            <p style={{ color: "rgba(255,255,255,0.85)", fontSize: "18px", maxWidth: "640px", lineHeight: "1.75" }}>
              Private, direct intercity transfers between <strong style={{ color: "#fff" }}>Makkah Al-Mukarramah</strong> and
              {" "}<strong style={{ color: "#fff" }}>Madinah Al-Munawwarah</strong> — for 1 to 18 passengers.
            </p>
            <div style={{ display: "flex", gap: "12px", marginTop: "28px", flexWrap: "wrap" }}>
              <a href="https://wa.me/966598947503" target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: "8px", backgroundColor: "#16866B", color: "#fff", fontSize: "15px", fontWeight: "600", padding: "12px 28px", borderRadius: "42px", textDecoration: "none" }}>
                <WhatsAppIcon size={17} /> Book on WhatsApp
              </a>
              <Link href="/book-online/" style={{ display: "inline-flex", alignItems: "center", gap: "8px", backgroundColor: "rgba(255,255,255,0.15)", color: "#fff", fontSize: "15px", fontWeight: "500", padding: "12px 28px", borderRadius: "42px", textDecoration: "none", border: "1px solid rgba(255,255,255,0.4)" }}>
                Book Online <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </section>

        {/* Route info */}
        <section className="section-padding">
          <div className="container">
            <p style={{ maxWidth: "820px", margin: "0 auto 36px", textAlign: "center", fontSize: "16px", color: "#5B6472", lineHeight: 1.75 }}>
              This page is an overview of the Makkah–Madinah journey in both directions: what the transfer includes, how to choose a vehicle and how to book. For the details of one direction, open <Link href="/routes/makkah-to-madinah/" style={{ color: "#1E73BE", fontWeight: 600, textDecoration: "underline" }}>Makkah to Madinah</Link> or <Link href="/routes/madinah-to-makkah/" style={{ color: "#1E73BE", fontWeight: 600, textDecoration: "underline" }}>Madinah to Makkah</Link> (with an optional Miqat stop). Starting from the coast? See <Link href="/routes/jeddah-to-madinah/" style={{ color: "#1E73BE", fontWeight: 600, textDecoration: "underline" }}>Jeddah to Madinah</Link>.
            </p>
            <div className="rg-2" style={{ display: "grid", gap: "28px", marginBottom: "56px" }}>
              {[
                { route: "Makkah → Madinah", time: "4–5 hours", from: "Your hotel in Makkah", to: "Your hotel in Madinah" },
                { route: "Madinah → Makkah", time: "4–5 hours", from: "Your hotel in Madinah", to: "Your hotel in Makkah" },
              ].map((r) => (
                <div key={r.route} style={{ backgroundColor: "#fff", border: "1px solid #E7E9EE", borderRadius: "8px", padding: "32px 28px", textAlign: "center" }}>
                  <div style={{ fontSize: "22px", fontWeight: "700", color: "#1E73BE", marginBottom: "16px" }}>{r.route}</div>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", marginBottom: "12px" }}>
                    <Clock size={16} color="#5B6472" />
                    <span style={{ fontSize: "15px", color: "#5B6472" }}>Travel time: {r.time}</span>
                  </div>
                  <div style={{ fontSize: "14px", color: "#5B6472" }}>{r.from} → {r.to}</div>
                </div>
              ))}
            </div>

            <h2 style={{ marginBottom: "32px", textAlign: "center" }}>Why Choose Our Transfer?</h2>
            <div className="rg-3" style={{ display: "grid", gap: "24px" }}>
              {[
                { title: "Private & Direct", desc: "No shared vehicles, no unnecessary stops. Your private vehicle goes directly to your destination." },
                { title: "Hotel to Hotel", desc: "We pick up from your hotel door in Makkah and drop you at your hotel door in Madinah." },
                { title: "All Vehicle Sizes", desc: "Camry for solo travellers, Hiace or Coaster for large groups — we have the right vehicle." },
                { title: "Fixed Price", desc: "Agreed price before your journey. No hidden charges, no meter surprises." },
                { title: "Experienced Drivers", desc: "Drivers who know both cities well and the best routes between them." },
                { title: "24/7 Booking Enquiries", desc: "Send your enquiry on WhatsApp at any hour and tell us the departure time you want." },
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

        {/* Where to go next: the two route pages, related services and guides */}
        <section className="section-padding" style={{ paddingTop: "0" }}>
          <div className="container" style={{ maxWidth: "860px" }}>
            <h2 style={{ fontSize: "26px", marginBottom: "12px" }}>Plan your Makkah and Madinah journey</h2>
            <p style={{ marginBottom: "16px" }}>
              Each direction has its own page with the road, timing and vehicle advice for that trip, including the Dhul Hulaifah Miqat stop on the way to Makkah.
            </p>
            <ul style={{ paddingLeft: "22px", listStyle: "disc", display: "grid", gap: "8px", marginBottom: "12px" }}>
              {[
                ["/routes/makkah-to-madinah/", "Makkah to Madinah taxi (Mecca to Medina)"],
                ["/routes/madinah-to-makkah/", "Madinah to Makkah taxi, with an optional Miqat stop"],
                ["/services/miqat-transfer/", "Miqat transfer service"],
                ["/services/ziyarat-tours/makkah/", "Makkah Ziyarat taxi"],
                ["/services/ziyarat-tours/madinah/", "Madinah Ziyarat taxi"],
                ["/blog/private-taxi-vs-shared-transport-umrah/", "Private taxi vs shared transport for Umrah pilgrims"],
                ["/blog/makkah-to-madinah-by-road-guide/", "Makkah to Madinah by road: guide"],
              ].map(([href, label]) => (
                <li key={href}><Link href={href} style={{ color: "#1E73BE", fontWeight: 600, textDecoration: "underline" }}>{label}</Link></li>
              ))}
            </ul>
          </div>
        </section>

        <section style={{ background: "var(--brand-gradient)", padding: "56px 0" }}>
          <div className="container" style={{ textAlign: "center" }}>
            <h2 style={{ color: "#fff", marginBottom: "16px" }}>Book Your Transfer Now</h2>
            <p style={{ color: "rgba(255,255,255,0.85)", fontSize: "17px", marginBottom: "32px" }}>Tell us your travel date, group size and pickup location.</p>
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
