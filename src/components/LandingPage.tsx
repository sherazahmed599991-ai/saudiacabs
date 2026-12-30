import Link from "next/link";
import { Car, Clock, Luggage, MapPin, Users } from "lucide-react";
import ArUnits from "@/components/ArUnits";
import { BookingSteps } from "@/components/BookingSteps";
import ContentSections from "@/components/ContentSections";
import FareRequest from "@/components/FareRequest";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { BreadcrumbSchema, CityServiceSchema, FAQSchema, RouteServiceSchema } from "@/components/JsonLd";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { waUrl } from "@/lib/contact";
import { FARE_TXT, fareMessage } from "@/lib/fare-request";
import { fleet } from "@/lib/fleet";
import { fleetAr, luggageAr, seatsAr } from "@/lib/fleet.ar";
import { UI, arPlace, hrefFor, type Lang } from "@/lib/i18n";
import type { Landing } from "@/lib/landing";
import { getRoute } from "@/lib/routes";

const TXT = {
  en: { distance: "Distance", time: "Travel time", price: "Price", approx: "Distances and times are approximate road figures and vary with traffic, season and the exact pickup and drop-off points.", vehicles: "Choosing a vehicle", passengers: "passengers", bags: "bags", related: "Related pages", faq: "Frequently Asked Questions", ctaText: "Send your trip details and we reply with the fare before you book." },
  ar: { distance: "المسافة", time: "مدة الرحلة", price: "السعر", approx: "المسافات والأوقات تقريبية، وتختلف حسب حركة المرور والموسم وموقعي الانطلاق والوصول.", vehicles: "اختيار السيارة المناسبة", passengers: "", bags: "", related: "صفحات ذات صلة", faq: "الأسئلة الشائعة", ctaText: "أرسل تفاصيل رحلتك وسنرد عليك بالسعر قبل الحجز." },
} as const;

const link = { color: "#1E73BE", fontWeight: 600, textDecoration: "underline" } as const;

/** Riyadh and Dammam landing page: one layout, separate text for each page and language. */
export default function LandingPage({ page, lang }: { page: Landing; lang: Lang }) {
  const x = TXT[lang];
  const ar = lang === "ar";
  const lh = ar ? 1.9 : 1.7;
  const fare = FARE_TXT[lang];
  const url = ar ? `/ar${page.path}` : page.path;
  const msg = fareMessage(lang, page.trip);
  const route = page.routeSlug ? getRoute(page.routeSlug) : undefined;
  const place = (n: string) => (ar ? arPlace(n) : n);
  const airport = page.path.startsWith("/services/airport-transfer/");
  const crumbs = [
    { name: UI[lang].home, url: hrefFor(lang, "/") },
    // The Arabic breadcrumb skips the section pages that exist only in English.
    ...(airport && !ar ? [{ name: "Airport Transfer", url: "/services/airport-transfer/" }] : []),
    { name: page.crumb, url },
  ];

  return (
    <>
      <BreadcrumbSchema items={crumbs} />
      <FAQSchema faqs={page.faqs} />
      {route && <RouteServiceSchema name={page.h1} description={page.description} url={url} from={place(route.from)} to={place(route.to)} />}
      {page.city && <CityServiceSchema name={page.h1} description={page.description} url={url} city={page.city.name} serviceType={page.city.serviceType} />}
      <Header />
      <main id="main-content" style={{ flex: 1 }}>
        <section style={{ background: "var(--brand-gradient)", padding: "64px 0 56px" }}>
          <div className="container">
            <div style={{ display: "flex", gap: "8px", marginBottom: "14px", flexWrap: "wrap", fontSize: "14px" }}>
              {crumbs.map((c, i) => (
                <span key={c.url} style={{ display: "contents" }}>
                  {i > 0 && <span style={{ color: "rgba(255,255,255,0.5)" }}>/</span>}
                  {i < crumbs.length - 1 ? (
                    <Link href={c.url} style={{ color: "rgba(255,255,255,0.75)" }}>{c.name}</Link>
                  ) : (
                    <span style={{ color: "#fff" }}>{c.name}</span>
                  )}
                </span>
              ))}
            </div>
            <h1 style={{ color: "#fff", marginBottom: "16px" }}>{page.h1}</h1>
            <p style={{ color: "rgba(255,255,255,0.88)", fontSize: "18px", maxWidth: "680px", lineHeight: ar ? 1.95 : 1.75, marginBottom: "24px" }}>{page.intro}</p>
            <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
              <a href={waUrl(msg)} target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
                <WhatsAppIcon size={17} /> {fare.button}
              </a>
              <Link href={hrefFor(lang, "/book-online/")} className="btn-outline" style={{ color: "#fff", borderColor: "rgba(255,255,255,0.7)" }}>
                {UI[lang].bookOnline}
              </Link>
            </div>
          </div>
        </section>

        <section className="section-padding">
          <div className="container" style={{ maxWidth: "860px" }}>
            {route && (
              <div className="rg-3 route-facts" style={{ display: "grid", gap: "16px", marginBottom: "24px" }}>
                {[
                  { Icon: MapPin, label: x.distance, value: ar ? <ArUnits text={route.distance} /> : route.distance },
                  { Icon: Clock, label: x.time, value: ar ? <ArUnits text={route.duration} /> : route.duration },
                  { Icon: Car, label: x.price, value: fare.price },
                ].map(({ Icon, label, value }) => (
                  <div key={label} style={{ border: "1px solid #E7E9EE", borderRadius: "8px", padding: "18px", backgroundColor: "#F6F7F9" }}>
                    <Icon size={18} color="#1E73BE" />
                    <div style={{ fontSize: "13px", color: "#5B6472", margin: "8px 0 2px" }}>{label}</div>
                    <div style={{ fontSize: "16px", fontWeight: 600, color: "#14141A" }}>{value}</div>
                  </div>
                ))}
              </div>
            )}
            <FareRequest message={msg} lang={lang} />
            {route && <p style={{ fontSize: "13.5px", lineHeight: lh, marginBottom: "36px" }}>{x.approx}</p>}

            <ContentSections sections={page.sections} lang={lang} />

            <h2 style={{ fontSize: "26px", marginBottom: "12px" }}>{x.vehicles}</h2>
            <p style={{ lineHeight: lh, marginBottom: "16px" }}>{page.vehicleAdvice}</p>
            <ul style={{ listStyle: "none", padding: 0, display: "grid", gap: "10px", marginBottom: "36px" }}>
              {fleet.map((v) => (
                <li key={v.slug} style={{ display: "flex", flexWrap: "wrap", gap: "6px 18px", alignItems: "center", border: "1px solid #E7E9EE", borderRadius: "8px", padding: "12px 16px" }}>
                  <Link href={hrefFor(lang, `/fleet/${v.slug}/`)} style={{ ...link, flex: "1 1 170px" }}>{ar ? fleetAr[v.slug].name : v.name}</Link>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: "6px", fontSize: "14px", color: "#5B6472" }}><Users size={14} aria-hidden="true" /> {ar ? seatsAr(v.seats) : `${v.seats} ${x.passengers}`}</span>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: "6px", fontSize: "14px", color: "#5B6472" }}><Luggage size={14} aria-hidden="true" /> {ar ? luggageAr(v.luggage) : `${v.luggage} ${x.bags}`}</span>
                </li>
              ))}
            </ul>

            <BookingSteps lang={lang} />

            <h2 style={{ fontSize: "26px", marginBottom: "12px" }}>{x.related}</h2>
            <ul style={{ paddingInlineStart: "20px", display: "grid", gap: "8px" }}>
              {page.links.map((l) => (
                <li key={l.href}><Link href={hrefFor(lang, l.href)} style={link}>{l.label}</Link></li>
              ))}
            </ul>
          </div>
        </section>

        <section style={{ backgroundColor: "#F6F7F9", borderTop: "1px solid #E7E9EE", padding: "64px 0" }}>
          <div className="container" style={{ maxWidth: "760px", margin: "0 auto" }}>
            <h2 style={{ textAlign: "center", marginBottom: "40px" }}>{x.faq}</h2>
            {page.faqs.map(({ q, a }) => (
              <div key={q} style={{ marginBottom: "24px", paddingBottom: "24px", borderBottom: "1px solid #E7E9EE" }}>
                <h3 style={{ fontSize: "17px", color: "#14141A", marginBottom: "8px" }}>{q}</h3>
                <p style={{ fontSize: "15px", lineHeight: lh }}>{a}</p>
              </div>
            ))}
          </div>
        </section>

        <section style={{ background: "var(--brand-gradient)", padding: "56px 0" }}>
          <div className="container" style={{ textAlign: "center" }}>
            <h2 style={{ color: "#fff", marginBottom: "14px" }}>{page.cta}</h2>
            <p style={{ color: "rgba(255,255,255,0.88)", lineHeight: lh, marginBottom: "28px" }}>{x.ctaText}</p>
            <a href={waUrl(msg)} target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ backgroundColor: "#fff", color: "#1E73BE", display: "inline-flex", gap: "8px", alignItems: "center" }}>
              <WhatsAppIcon size={18} /> {fare.button}
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
