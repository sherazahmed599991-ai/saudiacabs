import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock, MapPin } from "lucide-react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { BreadcrumbSchema } from "@/components/JsonLd";
import { buildMetadata } from "@/lib/seo";
import { routes, routeGroups, routeTitle } from "@/lib/routes";
import { FARE_ON_REQUEST_ROUTES, FARE_TXT } from "@/lib/fare-request";
import { waUrl } from "@/lib/contact";

export const metadata: Metadata = buildMetadata({
  title: "Private Taxi Routes Across Saudi Arabia",
  absoluteTitle: "Private Taxi Routes Across Saudi Arabia | Saudia Cabs",
  description:
    "Popular private transfer routes: Jeddah Airport to Makkah, Makkah to Madinah, Riyadh, Dammam, AlUla and cross-border trips. Distance, time and fixed quotes.",
  path: "/routes/",
});

const groupBlurb: Record<string, string> = {
  Umrah: "The journeys most pilgrims book: airport arrivals and the Makkah–Madinah run.",
  Intercity: "Shorter trips between cities in the western region.",
  "Long-distance": "Longer road transfers for groups, families and business travellers.",
  GCC: "Cross-border chauffeur trips arranged on request.",
};

export default function RoutesPage() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: "Home", url: "/" }, { name: "Routes", url: "/routes/" }]} />
      <Header />
      <main id="main-content" style={{ flex: 1 }}>
        <section style={{ background: "var(--brand-gradient)", padding: "64px 0 56px" }}>
          <div className="container" style={{ textAlign: "center" }}>
            <h1 style={{ color: "#fff", marginBottom: "16px" }}>Private Taxi Routes Across Saudi Arabia</h1>
            <p style={{ color: "rgba(255,255,255,0.88)", fontSize: "18px", maxWidth: "680px", margin: "0 auto 28px", lineHeight: 1.75 }}>
              See distance and travel time for our most requested transfers, then get a fixed quote on WhatsApp.
              Don&apos;t see your route? We cover other journeys on request.
            </p>
            <a href={waUrl("Salam, I need a quote for a private transfer")} target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
              <WhatsAppIcon size={17} /> Ask for a Quote
            </a>
          </div>
        </section>

        {routeGroups.map((group, i) => {
          const items = routes.filter((r) => r.group === group);
          if (items.length === 0) return null;
          return (
            <section key={group} className="section-padding" style={{ backgroundColor: i % 2 ? "#F6F7F9" : "#ffffff" }}>
              <div className="container">
                <h2 style={{ marginBottom: "8px" }}>{group === "GCC" ? "Cross-Border (GCC) Routes" : `${group} Routes`}</h2>
                <p style={{ marginBottom: "28px" }}>{groupBlurb[group]}</p>
                <div className="rg-3" style={{ display: "grid", gap: "20px" }}>
                  {items.map((r) => (
                    <Link
                      key={r.slug}
                      href={`/routes/${r.slug}/`}
                      style={{ display: "block", backgroundColor: "#fff", border: "1px solid #E7E9EE", borderRadius: "8px", padding: "22px", textDecoration: "none" }}
                    >
                      <h3 style={{ fontSize: "18px", marginBottom: "10px", color: "#14141A" }}>{routeTitle(r)}</h3>
                      {r.distance && <div style={{ display: "flex", flexWrap: "wrap", gap: "14px", fontSize: "14px", color: "#5B6472", marginBottom: "12px" }}>
                        <span style={{ display: "inline-flex", alignItems: "center", gap: "5px" }}><MapPin size={14} color="#1E73BE" /> {r.distance}</span>
                        <span style={{ display: "inline-flex", alignItems: "center", gap: "5px" }}><Clock size={14} color="#1E73BE" /> {r.duration}</span>
                      </div>}
                      <div style={{ fontSize: "14px", fontWeight: 600, color: "#1E73BE" }}>
                        {r.fromPrice ? `From ${r.fromPrice}` : FARE_ON_REQUEST_ROUTES.includes(r.slug) ? FARE_TXT.en.price : "Get a quote"} <ArrowRight size={14} style={{ verticalAlign: "-2px" }} />
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </section>
          );
        })}

        <section className="section-padding" style={{ background: "var(--brand-gradient)" }}>
          <div className="container" style={{ textAlign: "center" }}>
            <h2 style={{ color: "#fff", marginBottom: "14px" }}>Need a Different Route?</h2>
            <p style={{ color: "rgba(255,255,255,0.88)", maxWidth: "560px", margin: "0 auto 28px" }}>
              Tell us where you&apos;re starting and where you&apos;re going, anywhere in the Kingdom, and we&apos;ll quote it.
            </p>
            <Link href="/book-online/" className="btn-primary" style={{ backgroundColor: "#fff", color: "#1E73BE" }}>
              Book Online
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
