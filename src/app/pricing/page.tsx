import type { Metadata } from "next";
import { isPhoto } from "@/lib/vehicle-photo";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import { BreadcrumbSchema, FAQSchema } from "@/components/JsonLd";
import { buildMetadata } from "@/lib/seo";
import { faqGroups } from "@/lib/faqs";
import { formatFrom, tripPrices, vehiclePrices, type PriceRow } from "@/lib/pricing";
import { waUrl } from "@/lib/contact";
import { FARE_TXT, fareMessage } from "@/lib/fare-request";

export const metadata: Metadata = buildMetadata({
  title: "Pricing — Starting Prices for Transfers",
  description:
    "Starting prices for airport transfers, Makkah–Madinah transfers, Ziyarat day trips and vehicles. Every fare is fixed on WhatsApp before you book.",
  path: "/pricing/",
  keywords: ["saudia cabs prices", "umrah taxi price", "jeddah airport to makkah taxi price", "ziyarat tour price"],
});

// Reuse the site's own FAQ answers about fixed fares and payment.
const pricingFaqs = [faqGroups[0].items[1], faqGroups[0].items[2], faqGroups[4].items[2]];

function Row({ row }: { row: PriceRow }) {
  const from = formatFrom(row.fromSar);
  return (
    <div className="price-row" style={{ display: "flex", gap: "16px", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", padding: "20px 24px", borderBottom: "1px solid #E7E9EE" }}>
      <div style={{ flex: "1 1 280px", minWidth: 0, display: "flex", alignItems: "center", gap: "16px" }}>
        {row.image && (
          <Link href={row.href} aria-hidden="true" tabIndex={-1} style={{ flexShrink: 0 }}>
            <div style={{ position: "relative", width: "132px", height: isPhoto(row.image) ? "66px" : "84px", borderRadius: "8px", overflow: "hidden", backgroundColor: "#F6F7F9", border: "1px solid #E7E9EE" }}>
              <Image src={row.image} alt={`${row.label} — ${row.detail.split(",")[0]}`} fill sizes="132px" style={{ objectFit: "cover" }} />
            </div>
          </Link>
        )}
        <div style={{ minWidth: 0 }}>
          <Link href={row.href} style={{ fontSize: "17px", fontWeight: 600, color: "#14141A", textDecoration: "none" }}>
            {row.label}
          </Link>
          {row.badge && (
            <span style={{ marginLeft: "10px", padding: "2px 9px", borderRadius: "999px", backgroundColor: "#00008B", color: "#AEB2E6", fontSize: "12px", fontWeight: 700, letterSpacing: "0.04em", textTransform: "uppercase", whiteSpace: "nowrap" }}>
              {row.badge}
            </span>
          )}
          <p style={{ fontSize: "14px", color: "#5B6472", marginTop: "4px", lineHeight: 1.6 }}>{row.detail}</p>
        </div>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: "14px", flexWrap: "wrap" }}>
        <span style={{ fontSize: "18px", fontWeight: 700, color: from ? "#1E73BE" : "#5B6472", whiteSpace: "nowrap" }}>
          {from ?? (row.onRequest ? FARE_TXT.en.price : "Get a quote")}
        </span>
        <a
          href={waUrl(row.onRequest ? fareMessage("en", row.label) : `Salam, I would like a quote for: ${row.label}`)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-whatsapp"
          style={{ padding: "9px 18px", fontSize: "14px" }}
        >
          <WhatsAppIcon size={15} /> Quote
        </a>
      </div>
    </div>
  );
}

function Table({ title, intro, rows }: { title: string; intro: string; rows: PriceRow[] }) {
  return (
    <section style={{ marginBottom: "52px" }}>
      <h2 style={{ fontSize: "26px", marginBottom: "8px" }}>{title}</h2>
      <p style={{ marginBottom: "18px" }}>{intro}</p>
      <div style={{ border: "1px solid #E7E9EE", borderRadius: "8px", overflow: "hidden", backgroundColor: "#fff" }}>
        {rows.map((r) => (
          <Row key={r.key} row={r} />
        ))}
      </div>
    </section>
  );
}

export default function PricingPage() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: "Home", url: "/" }, { name: "Pricing", url: "/pricing/" }]} />
      <FAQSchema faqs={pricingFaqs} />
      <Header />
      <main id="main-content" style={{ flex: 1 }}>
        <PageHero
          title="Pricing"
          intro="Starting prices for our most popular trips and vehicles. Your fare is fixed with you on WhatsApp before you confirm, so there are no meters and no surprises."
          crumbs={[{ label: "Pricing" }]}
        />

        <section className="section-padding">
          <div className="container" style={{ maxWidth: "900px" }}>
            <Table
              title="Starting prices by trip"
              intro="The final price depends on your route, vehicle and group size."
              rows={tripPrices}
            />
            <Table
              title="Starting prices by vehicle"
              intro="Choose by group size and luggage. Tell us both and we will recommend the best fit."
              rows={vehiclePrices}
            />

            <section style={{ marginBottom: "52px" }}>
              <h2 style={{ fontSize: "26px", marginBottom: "12px" }}>How your fare is set</h2>
              <ul style={{ paddingLeft: "22px", display: "grid", gap: "8px" }}>
                <li>Prices shown are starting prices. The final fare depends on the route, the vehicle and the size of your group.</li>
                <li>We agree the fare with you on WhatsApp before you confirm, with no meters and no hidden charges.</li>
                <li>Payment terms are agreed with you when your booking is confirmed.</li>
                <li>Riyadh and Dammam services are Fare on Request. Send your trip on WhatsApp and we reply with the fare.</li>
                <li>Cross-border trips are arranged on request, so send your dates and the nationality of each traveller.</li>
              </ul>
            </section>

            <h2 style={{ fontSize: "26px", marginBottom: "16px" }}>Pricing questions</h2>
            {pricingFaqs.map(({ q, a }) => (
              <div key={q} style={{ marginBottom: "20px", paddingBottom: "20px", borderBottom: "1px solid #E7E9EE" }}>
                <h3 style={{ fontSize: "17px", color: "#14141A", marginBottom: "8px" }}>{q}</h3>
                <p style={{ fontSize: "15.5px", lineHeight: 1.8 }}>{a}</p>
              </div>
            ))}
            <p>
              <Link href="/faq/" style={{ color: "#1E73BE", fontWeight: 600, textDecoration: "underline" }}>See all questions</Link>
            </p>
          </div>
        </section>

        <section style={{ background: "var(--brand-gradient)", padding: "56px 0" }}>
          <div className="container" style={{ textAlign: "center" }}>
            <h2 style={{ color: "#fff", marginBottom: "14px" }}>Get Your Fixed Quote</h2>
            <p style={{ color: "rgba(255,255,255,0.88)", marginBottom: "28px" }}>
              Send your date, pickup, destination and passengers and we will reply with a fixed fare.
            </p>
            <div style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" }}>
              <a href={waUrl("Salam, I would like a fixed quote for a private transfer.")} target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
                <WhatsAppIcon size={17} /> Quote on WhatsApp
              </a>
              <Link href="/book-online/" className="btn-outline" style={{ color: "#fff", borderColor: "rgba(255,255,255,0.7)" }}>
                Book Online <ArrowRight size={16} style={{ verticalAlign: "-3px" }} />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
