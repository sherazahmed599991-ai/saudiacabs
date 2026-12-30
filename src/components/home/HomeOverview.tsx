import Link from "next/link";
import { ArrowRight, Plane, Route as RouteIcon, ArrowLeftRight } from "lucide-react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { waUrl } from "@/lib/contact";
import { getRoute } from "@/lib/routes";
import { OFFER_ON, offerFromSar } from "@/lib/offers";

const link = { color: "#1E73BE", fontWeight: 600, textDecoration: "underline" } as const;

const card = {
  backgroundColor: "#fff",
  border: "1px solid #E7E9EE",
  borderRadius: "8px",
  padding: "28px 24px",
  display: "flex",
  flexDirection: "column",
} as const;

const iconWrap = {
  width: "44px",
  height: "44px",
  backgroundColor: "#EEF1FF",
  borderRadius: "50%",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  marginBottom: "16px",
} as const;

function RouteLine({ slug, label }: { slug: string; label: string }) {
  const r = getRoute(slug);
  return (
    <li style={{ fontSize: "14.5px", color: "#5B6472" }}>
      <Link href={`/routes/${slug}/`} style={link}>{label}</Link>
      {r?.distance ? <span> · {r.distance}, {r.duration}</span> : null}
    </li>
  );
}

/**
 * Homepage overview: what the service is, the three kinds of trip we cover, the
 * vehicles and how booking works. Every fact here is already stated elsewhere on
 * the site (route data, fleet page, offer settings). No prices are written into
 * the text; the offer line reads its figure from src/lib/offers.ts.
 */
export default function HomeOverview() {
  return (
    <section className="section-padding" style={{ backgroundColor: "#ffffff" }} aria-labelledby="home-overview-h2">
      <div className="container">
        <div style={{ textAlign: "center", marginBottom: "40px" }}>
          <h2 id="home-overview-h2" style={{ marginBottom: "14px" }}>How Our Private Taxi Service Works Across Saudi Arabia</h2>
          <p style={{ fontSize: "17px", color: "#5B6472", maxWidth: "760px", margin: "0 auto" }}>
            Saudia Cabs arranges private taxis and a private chauffeur service for pilgrims, families and business travellers.
            Each trip is a private vehicle with your own driver, not a shared shuttle, and you agree the fare with us on WhatsApp before you confirm.
          </p>
        </div>

        <div className="rg-3" style={{ display: "grid", gap: "24px", marginBottom: "36px" }}>
          <article style={card}>
            <div style={iconWrap}><ArrowLeftRight size={22} color="#1E73BE" /></div>
            <h3 style={{ fontSize: "19px", color: "#14141A", marginBottom: "10px" }}>Umrah Taxi: Makkah &amp; Madinah (Madina)</h3>
            <p style={{ fontSize: "15px", color: "#5B6472", lineHeight: 1.7, marginBottom: "14px" }}>
              The road between Makkah (Mecca) and Madinah (Medina) is a long journey by road, so many pilgrims book a private taxi
              for the whole group and their luggage. We run it in both directions. A Miqat stop at Dhul Hulaifah (Abyar Ali) is available on the
              Madinah to Makkah route; tell us when you book if you want it.
            </p>
            {OFFER_ON && (
              <p style={{ fontSize: "14px", color: "#1E73BE", fontWeight: 600, marginBottom: "12px" }}>
                Special offer on Makkah ↔ Madinah from SAR {offerFromSar}, one way, per vehicle.
              </p>
            )}
            <ul style={{ listStyle: "none", padding: 0, display: "grid", gap: "8px", marginBottom: "16px" }}>
              <RouteLine slug="makkah-to-madinah" label="Makkah to Madinah taxi" />
              <RouteLine slug="madinah-to-makkah" label="Madinah to Makkah taxi" />
            </ul>
            <Link href="/services/makkah-madinah-transfer/" style={{ ...link, marginTop: "auto", display: "inline-flex", alignItems: "center", gap: "6px", textDecoration: "none" }}>
              Makkah–Madinah transfer service <ArrowRight size={14} />
            </Link>
          </article>

          <article style={card}>
            <div style={iconWrap}><Plane size={22} color="#1E73BE" /></div>
            <h3 style={{ fontSize: "19px", color: "#14141A", marginBottom: "10px" }}>Airport Transfers in Saudi Arabia</h3>
            <p style={{ fontSize: "15px", color: "#5B6472", lineHeight: 1.7, marginBottom: "14px" }}>
              Landing at Jeddah (KAIA) or Madinah (MED)? Send your flight number on WhatsApp and we arrange a private pickup to
              your hotel, whether that is in Jeddah, Makkah or Madinah. We also cover Riyadh, Dammam, AlUla and Taif airports.
            </p>
            <ul style={{ listStyle: "none", padding: 0, display: "grid", gap: "8px", marginBottom: "16px" }}>
              <RouteLine slug="jeddah-to-makkah" label="Jeddah to Makkah taxi" />
              <RouteLine slug="jeddah-to-madinah" label="Jeddah to Madinah taxi" />
              <li style={{ fontSize: "14.5px", color: "#5B6472" }}>
                <Link href="/services/airport-transfer/madinah/" style={link}>Madinah Airport (MED) taxi</Link>
              </li>
            </ul>
            <Link href="/services/airport-transfer/" style={{ ...link, marginTop: "auto", display: "inline-flex", alignItems: "center", gap: "6px", textDecoration: "none" }}>
              All airport transfers <ArrowRight size={14} />
            </Link>
          </article>

          <article style={card}>
            <div style={iconWrap}><RouteIcon size={22} color="#1E73BE" /></div>
            <h3 style={{ fontSize: "19px", color: "#14141A", marginBottom: "10px" }}>Long-Distance Intercity Transfers</h3>
            <p style={{ fontSize: "15px", color: "#5B6472", lineHeight: 1.7, marginBottom: "14px" }}>
              Between Riyadh, Jeddah, Makkah, Madinah, Taif, AlUla and beyond, a private taxi lets you set the departure time
              and stops with your driver. For a route not listed, tell us your pickup and destination and we will quote it.
            </p>
            <ul style={{ listStyle: "none", padding: 0, display: "grid", gap: "8px", marginBottom: "16px" }}>
              <RouteLine slug="riyadh-to-jeddah" label="Riyadh to Jeddah taxi" />
              <RouteLine slug="jeddah-to-riyadh" label="Jeddah to Riyadh taxi" />
              <RouteLine slug="riyadh-to-makkah" label="Riyadh to Makkah taxi" />
            </ul>
            <Link href="/routes/" style={{ ...link, marginTop: "auto", display: "inline-flex", alignItems: "center", gap: "6px", textDecoration: "none" }}>
              See all routes <ArrowRight size={14} />
            </Link>
          </article>
        </div>

        <div className="rg-2" style={{ display: "grid", gap: "24px", marginBottom: "36px", alignItems: "start" }}>
          <div>
            <h3 style={{ fontSize: "20px", color: "#14141A", marginBottom: "10px" }}>Choose the vehicle that fits your group</h3>
            <p style={{ fontSize: "15.5px", lineHeight: 1.75, color: "#5B6472" }}>
              Our fleet runs from the Toyota Camry (4 passengers), Ford Taurus 2026 (4) and Hyundai Staria (7) to the GMC Yukon (7), Toyota Hiace
              (11) and Toyota Coaster (18). Tell us how many people are travelling and how many bags you have, and we will
              confirm which vehicle fits. Need a driver for a day of visits, a business trip or a set number of hours? Ask for a private chauffeur when you message us and we will quote it. Compare the vehicles on our <Link href="/fleet/" style={link}>fleet page</Link>.
            </p>
          </div>
          <div>
            <h3 style={{ fontSize: "20px", color: "#14141A", marginBottom: "10px" }}>Book in three steps</h3>
            <p style={{ fontSize: "15.5px", lineHeight: 1.75, color: "#5B6472" }}>
              Send your pickup, destination, date and passengers on WhatsApp or through the{" "}
              <Link href="/book-online/" style={link}>online booking form</Link>. We reply with a fixed quote, and once you
              confirm, your driver meets you at the agreed point. See the <Link href="/pricing/" style={link}>pricing page</Link>{" "}
              for starting fares.
            </p>
          </div>
        </div>

        <div style={{ display: "flex", gap: "14px", flexWrap: "wrap", justifyContent: "center" }}>
          <a
            href={waUrl("Salam, I want to book a private taxi in Saudi Arabia")}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp"
          >
            <WhatsAppIcon size={18} /> Book on WhatsApp
          </a>
          <a
            href={waUrl("Salam, I want a fixed quote for a private taxi")}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline"
            style={{ display: "inline-flex", alignItems: "center", gap: "8px" }}
          >
            <WhatsAppIcon size={18} /> Get a Quotation
          </a>
          <Link href="/book-online/" className="btn-primary" style={{ display: "inline-flex", alignItems: "center", gap: "8px" }}>
            Book Online <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
