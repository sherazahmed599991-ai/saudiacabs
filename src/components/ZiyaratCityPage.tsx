import Link from "next/link";
import { CheckCircle, Clock, MapPin, Car } from "lucide-react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { BreadcrumbSchema, CityServiceSchema, FAQSchema } from "@/components/JsonLd";
import { BookingSteps } from "@/components/BookingSteps";
import { waUrl } from "@/lib/contact";
import { formatFrom, tripPrices } from "@/lib/pricing";
import type { ZiyaratCity } from "@/lib/ziyarat";

const link = { color: "#1E73BE", fontWeight: 600, textDecoration: "underline" } as const;

/** One Ziyarat page for one city. The layout is shared; every word of content comes from lib/ziyarat.ts. */
export default function ZiyaratCityPage({ data }: { data: ZiyaratCity }) {
  const url = `/services/ziyarat-tours/${data.slug}/`;
  const fromSar = tripPrices.find((p) => p.key === "ziyarat")?.fromSar;
  const quoteMsg = `Salam, I would like a private Ziyarat tour in ${data.city}.`;

  return (
    <>
      <CityServiceSchema
        name={`${data.city} Ziyarat taxi`}
        description={data.description}
        url={url}
        city={data.city}
        serviceType="Private Ziyarat tour with driver"
        fromSar={fromSar}
      />
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "/" },
          { name: "Services", url: "/services/" },
          { name: "Ziyarat Tours", url: "/services/ziyarat-tours/" },
          { name: `${data.city} Ziyarat Taxi`, url },
        ]}
      />
      <FAQSchema faqs={data.faqs} />
      <Header />
      <main id="main-content" style={{ flex: 1 }}>
        <section style={{ background: "var(--brand-gradient)", padding: "64px 0 56px" }}>
          <div className="container">
            <div style={{ display: "flex", gap: "8px", marginBottom: "14px", flexWrap: "wrap", fontSize: "14px" }}>
              <Link href="/" style={{ color: "rgba(255,255,255,0.75)" }}>Home</Link>
              <span style={{ color: "rgba(255,255,255,0.5)" }}>/</span>
              <Link href="/services/" style={{ color: "rgba(255,255,255,0.75)" }}>Services</Link>
              <span style={{ color: "rgba(255,255,255,0.5)" }}>/</span>
              <Link href="/services/ziyarat-tours/" style={{ color: "rgba(255,255,255,0.75)" }}>Ziyarat Tours</Link>
              <span style={{ color: "rgba(255,255,255,0.5)" }}>/</span>
              <span style={{ color: "#fff" }}>{data.city}</span>
            </div>
            <h1 style={{ color: "#fff", marginBottom: "16px" }}>{data.h1}</h1>
            <p style={{ color: "rgba(255,255,255,0.88)", fontSize: "18px", maxWidth: "720px", lineHeight: 1.75, marginBottom: "24px" }}>{data.intro}</p>
            <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
              <a href={waUrl(quoteMsg)} target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
                <WhatsAppIcon size={17} /> Get a Fixed Quote
              </a>
              <Link href="/book-online/" className="btn-outline" style={{ color: "#fff", borderColor: "rgba(255,255,255,0.7)" }}>
                Book Online
              </Link>
            </div>
          </div>
        </section>

        <section className="section-padding">
          <div className="container" style={{ maxWidth: "860px" }}>
            <div className="rg-3" style={{ display: "grid", gap: "16px", marginBottom: "40px" }}>
              {[
                { Icon: Clock, label: "Trip length", value: data.duration.split(",")[0].replace("Usually ", "") },
                { Icon: MapPin, label: "Places", value: `${data.stops.length} main stops, your choice` },
                { Icon: Car, label: "Price", value: fromSar ? `Day trips ${formatFrom(fromSar)?.replace("From", "from")}` : "Contact us for the latest quotation" },
              ].map(({ Icon, label, value }) => (
                <div key={label} style={{ border: "1px solid #E7E9EE", borderRadius: "8px", padding: "18px", backgroundColor: "#F6F7F9" }}>
                  <Icon size={18} color="#1E73BE" />
                  <div style={{ fontSize: "13px", color: "#5B6472", margin: "8px 0 2px" }}>{label}</div>
                  <div style={{ fontSize: "16px", fontWeight: 600, color: "#14141A" }}>{value}</div>
                </div>
              ))}
            </div>
            <p style={{ fontSize: "13.5px", marginBottom: "36px" }}>
              Starting prices are listed on our <Link href="/pricing/" style={link}>pricing page</Link>. The final fare depends on your vehicle, group and sites, and we agree it with you on WhatsApp before you confirm.
            </p>

            <h2 style={{ fontSize: "26px", marginBottom: "16px" }}>Ziyarat sites in {data.city} ({data.altName})</h2>
            <div style={{ display: "grid", gap: "18px", marginBottom: "36px" }}>
              {data.stops.map((s) => (
                <div key={s.name} style={{ display: "flex", gap: "14px" }}>
                  <CheckCircle size={20} color="#1E73BE" style={{ flexShrink: 0, marginTop: "2px" }} />
                  <div>
                    <div style={{ fontSize: "16px", fontWeight: 600, color: "#14141A", marginBottom: "4px" }}>{s.name}</div>
                    <p style={{ fontSize: "15px", lineHeight: 1.7 }}>{s.note}</p>
                  </div>
                </div>
              ))}
            </div>

            <h2 style={{ fontSize: "26px", marginBottom: "16px" }}>{data.itineraryHeading}</h2>
            <ol style={{ listStyle: "none", padding: 0, display: "grid", gap: "14px", marginBottom: "36px" }}>
              {data.itinerary.map((step, i) => (
                <li key={step.label} style={{ display: "flex", gap: "14px" }}>
                  <span aria-hidden="true" style={{ flexShrink: 0, width: "30px", height: "30px", borderRadius: "50%", backgroundColor: "#00008B", color: "#AEB2E6", fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "14px" }}>{i + 1}</span>
                  <p style={{ fontSize: "15.5px" }}><strong style={{ color: "#14141A" }}>{step.label}.</strong> {step.text}</p>
                </li>
              ))}
            </ol>
            <p style={{ marginBottom: "36px" }}>{data.duration}</p>

            <h2 style={{ fontSize: "26px", marginBottom: "16px" }}>Tips for your {data.city} Ziyarat</h2>
            <ul style={{ paddingLeft: "22px", listStyle: "disc", display: "grid", gap: "8px", marginBottom: "36px" }}>
              {data.tips.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>

            <h2 style={{ fontSize: "26px", marginBottom: "12px" }}>Choosing a vehicle</h2>
            <p style={{ marginBottom: "36px" }}>
              Seats and luggage follow the <Link href="/fleet/" style={link}>fleet page</Link>: a Toyota Camry takes up to 4 passengers, a Hyundai Staria 7, a GMC Yukon 7, a Toyota Hiace 11 and a Toyota Coaster 18. For a family, the Staria is the usual choice because of its seats and luggage space.
            </p>

            <BookingSteps />

            <h2 style={{ fontSize: "26px", marginBottom: "12px" }}>Related</h2>
            <ul style={{ paddingLeft: "22px", listStyle: "disc", display: "grid", gap: "8px", marginBottom: "12px" }}>
              {data.related.map((r) => (
                <li key={r.href}><Link href={r.href} style={link}>{r.label}</Link></li>
              ))}
            </ul>
          </div>
        </section>

        <section style={{ backgroundColor: "#F6F7F9", borderTop: "1px solid #E7E9EE", padding: "64px 0" }}>
          <div className="container" style={{ maxWidth: "760px", margin: "0 auto" }}>
            <h2 style={{ textAlign: "center", marginBottom: "40px" }}>Frequently Asked Questions</h2>
            {data.faqs.map(({ q, a }) => (
              <div key={q} style={{ marginBottom: "24px", paddingBottom: "24px", borderBottom: "1px solid #E7E9EE" }}>
                <h3 style={{ fontSize: "17px", color: "#14141A", marginBottom: "8px" }}>{q}</h3>
                <p style={{ fontSize: "15px", lineHeight: 1.7 }}>{a}</p>
              </div>
            ))}
          </div>
        </section>

        <section style={{ background: "var(--brand-gradient)", padding: "56px 0" }}>
          <div className="container" style={{ textAlign: "center" }}>
            <h2 style={{ color: "#fff", marginBottom: "14px" }}>Book your {data.city} Ziyarat</h2>
            <p style={{ color: "rgba(255,255,255,0.88)", marginBottom: "28px" }}>Tell us your date, group size and the sites you want, and we will reply with a fixed quote.</p>
            <a href={waUrl(quoteMsg)} target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ backgroundColor: "#fff", color: "#1E73BE", display: "inline-flex", gap: "8px", alignItems: "center" }}>
              <WhatsAppIcon size={18} /> WhatsApp +966 59 894 7503
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
