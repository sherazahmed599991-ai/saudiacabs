import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle, Clock, MapPin, Plane } from "lucide-react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { BreadcrumbSchema, CityServiceSchema, FAQSchema } from "@/components/JsonLd";
import { BookingSteps, RelatedContent } from "@/components/BookingSteps";
import { buildMetadata } from "@/lib/seo";
import { getLocation, locations } from "@/lib/locations";
import { getRoutesForLocation, routeTitle } from "@/lib/routes";
import { waUrl } from "@/lib/contact";
import { CITY_IMAGE_ALT, cityImage } from "@/lib/city-images";
import PhotoCredit from "@/components/PhotoCredit";
import { FARE_ON_REQUEST_CITIES, FARE_TXT, fareMessage } from "@/lib/fare-request";
import { locationContent } from "@/lib/location-content";
import FareRequest from "@/components/FareRequest";
import ContentSections from "@/components/ContentSections";

export const dynamicParams = false;

/** Service pages that matter most for each city (existing pages only). */
const CITY_SERVICES: Record<string, { label: string; href: string }[]> = {
  makkah: [
    { label: "Umrah taxi service", href: "/services/#umrah-taxi" },
    { label: "Makkah Ziyarat taxi", href: "/services/ziyarat-tours/makkah/" },
    { label: "Makkah–Madinah transfer", href: "/services/makkah-madinah-transfer/" },
    { label: "Miqat transfers", href: "/services/miqat-transfer/" },
  ],
  madinah: [
    { label: "Madinah Airport (MED) taxi", href: "/services/airport-transfer/madinah/" },
    { label: "Madinah Ziyarat taxi", href: "/services/ziyarat-tours/madinah/" },
    { label: "Makkah–Madinah transfer", href: "/services/makkah-madinah-transfer/" },
    { label: "Miqat transfers", href: "/services/miqat-transfer/" },
  ],
  jeddah: [
    { label: "Jeddah Airport transfer", href: "/services/airport-transfer/jeddah/" },
    { label: "Umrah taxi service", href: "/services/#umrah-taxi" },
    { label: "Group packages", href: "/services/group-packages/" },
  ],
  riyadh: [
    { label: "Riyadh Airport (RUH) taxi", href: "/services/airport-transfer/riyadh/" },
    { label: "Riyadh to Makkah", href: "/routes/riyadh-to-makkah/" },
    { label: "Riyadh to Dammam", href: "/routes/riyadh-to-dammam/" },
  ],
  dammam: [
    { label: "Dammam Airport (DMM) taxi", href: "/services/airport-transfer/dammam/" },
    { label: "Dammam to Riyadh", href: "/routes/dammam-to-riyadh/" },
    { label: "Dammam to Makkah", href: "/routes/dammam-to-makkah/" },
    { label: "Dammam to Madinah", href: "/routes/dammam-to-madinah/" },
  ],
};
const DEFAULT_SERVICES = [
  { label: "All taxi services", href: "/services/" },
  { label: "Airport transfers", href: "/services/airport-transfer/" },
  { label: "Pricing", href: "/pricing/" },
];

export function generateStaticParams() {
  return locations.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const loc = getLocation(slug);
  if (!loc) return {};
  const content = locationContent[loc.slug];

  return buildMetadata({
    title: content?.title ?? `Taxi Service in ${loc.name}`,
    description: content?.description ?? `Private taxi and chauffeur service in ${loc.name}${loc.airport ? `, including ${loc.airport.code} airport pickups` : ""}. Fixed quotes on WhatsApp, enquiries 24/7.`,
    path: `/locations/${loc.slug}/`,
    keywords: [`taxi ${loc.name.toLowerCase()}`, `private taxi ${loc.name.toLowerCase()}`, `${loc.name.toLowerCase()} chauffeur`],
  });
}

export default async function LocationPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const loc = getLocation(slug);
  if (!loc) notFound();

  const related = getRoutesForLocation(loc.slug);
  // Neighbouring cities (next four in the list, wrapping round), so every city page is linked from a few others.
  // Dammam has airport and intercity transfers but no local city rides, so it is left out of these lists.
  const pickupOnly = loc.slug === "dammam";
  const served = locations.filter((l) => l.slug !== "dammam");
  const at = served.findIndex((l) => l.slug === loc.slug);
  const otherCities = pickupOnly ? [] : [1, 2, 3, 4].map((n) => served[(at + n) % served.length]).filter((l) => l.slug !== loc.slug);
  const content = locationContent[loc.slug];
  const photo = cityImage(loc.slug);
  const onRequest = FARE_ON_REQUEST_CITIES.includes(loc.slug);
  const quoteMsg = onRequest ? fareMessage("en", `private taxi ${pickupOnly ? "from" : "in"} ${loc.name}\nDestination: `) : `Salam, I need a private taxi in ${loc.name}.`;

  return (
    <>
      <BreadcrumbSchema items={[
        { name: "Home", url: "/" },
        { name: "Locations", url: "/locations/" },
        { name: loc.name, url: `/locations/${loc.slug}/` },
      ]} />
      <FAQSchema faqs={loc.faqs} />
      {content && (
        <CityServiceSchema name={`${loc.name} taxi`} description={content.description} url={`/locations/${loc.slug}/`} city={loc.name} serviceType={pickupOnly ? "Airport and intercity transfers" : "Private taxi service"} />
      )}
      <Header />
      <main id="main-content" style={{ flex: 1 }}>
        <section style={{ background: "var(--brand-gradient)", padding: "64px 0 56px" }}>
          <div className="container">
            <div style={{ display: "flex", gap: "8px", marginBottom: "14px", flexWrap: "wrap", fontSize: "14px" }}>
              <Link href="/" style={{ color: "rgba(255,255,255,0.75)" }}>Home</Link>
              <span style={{ color: "rgba(255,255,255,0.5)" }}>/</span>
              <Link href="/locations/" style={{ color: "rgba(255,255,255,0.75)" }}>Locations</Link>
              <span style={{ color: "rgba(255,255,255,0.5)" }}>/</span>
              <span style={{ color: "#fff" }}>{loc.name}</span>
            </div>
            <h1 style={{ color: "#fff", marginBottom: "16px" }}>{content?.h1 ?? `Taxi Service in ${loc.name}`}</h1>
            <p style={{ color: "rgba(255,255,255,0.88)", fontSize: "18px", maxWidth: "680px", lineHeight: 1.75, marginBottom: "24px" }}>
              {loc.summary}
            </p>
            <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
              <a href={waUrl(quoteMsg)} target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
                <WhatsAppIcon size={17} /> {onRequest ? FARE_TXT.en.button : "Get a Fixed Quote"}
              </a>
              <Link href="/book-online/" className="btn-outline" style={{ color: "#fff", borderColor: "rgba(255,255,255,0.7)" }}>
                Book Online
              </Link>
            </div>
          </div>
        </section>

        <section className="section-padding">
          <div className="container" style={{ maxWidth: "900px" }}>
            {pickupOnly && photo && (
              <div style={{ position: "relative", aspectRatio: "2 / 1", borderRadius: "8px", overflow: "hidden", marginBottom: "10px" }}>
                <Image src={photo} alt={CITY_IMAGE_ALT[loc.slug] ?? loc.name} fill sizes="(max-width: 900px) 100vw, 860px" style={{ objectFit: "cover", objectPosition: "50% 0%" }} />
              </div>
            )}
            {pickupOnly && photo && <PhotoCredit slugs={[loc.slug]} />}
            {loc.airport && (
              <div style={{ border: "1px solid #E7E9EE", borderRadius: "8px", padding: "20px", backgroundColor: "#F6F7F9", display: "flex", gap: "14px", alignItems: "center", flexWrap: "wrap", marginBottom: "40px" }}>
                <Plane size={22} color="#1E73BE" />
                <div style={{ flex: 1, minWidth: "220px" }}>
                  <div style={{ fontWeight: 600, color: "#14141A" }}>{loc.airport.name} ({loc.airport.code})</div>
                  <div style={{ fontSize: "14px", color: "#5B6472" }}>Send your flight number and we&apos;ll arrange the pickup.</div>
                </div>
                {loc.airportPage && (
                  <Link href={loc.airportPage} style={{ color: "#1E73BE", fontWeight: 600, textDecoration: "underline" }}>
                    Airport transfer details
                  </Link>
                )}
              </div>
            )}

            {onRequest && <FareRequest message={quoteMsg} />}

            <p style={{ fontSize: "15px", marginBottom: "28px", display: "flex", flexWrap: "wrap", gap: "6px 16px" }}>
              <strong style={{ color: "#14141A" }}>{pickupOnly ? "Trips from" : "Services in"} {loc.name}:</strong>
              {[...(CITY_SERVICES[loc.slug] ?? DEFAULT_SERVICES), { label: "All services", href: "/services/" }].map((l) => (
                <Link key={l.href + l.label} href={l.href} style={{ color: "#1E73BE", fontWeight: 600, textDecoration: "underline" }}>{l.label}</Link>
              ))}
            </p>

            <h2 style={{ fontSize: "26px", marginBottom: "16px" }}>{pickupOnly ? "What we offer from" : "What we cover in"} {loc.name}</h2>
            <div className="rg-2" style={{ display: "grid", gap: "14px", marginBottom: "40px" }}>
              {loc.highlights.map((h) => (
                <div key={h} style={{ display: "flex", gap: "12px" }}>
                  <CheckCircle size={20} color="#1E73BE" style={{ flexShrink: 0, marginTop: "2px" }} />
                  <p style={{ fontSize: "15.5px" }}>{h}</p>
                </div>
              ))}
            </div>

            {content && <ContentSections sections={content.sections} />}

            {related.length > 0 && (
              <>
                <h2 style={{ fontSize: "26px", marginBottom: "16px" }}>{onRequest ? "Routes to and from" : "Popular routes from"} {loc.name}</h2>
                <div className="rg-2" style={{ display: "grid", gap: "14px", marginBottom: "24px" }}>
                  {related.map((r) => (
                    <Link key={r.slug} href={`/routes/${r.slug}/`} style={{ display: "block", border: "1px solid #E7E9EE", borderRadius: "8px", padding: "16px", textDecoration: "none", backgroundColor: "#fff" }}>
                      <div style={{ fontWeight: 600, color: "#14141A", marginBottom: "6px" }}>{routeTitle(r)}</div>
                      {r.distance && <div style={{ display: "flex", gap: "14px", fontSize: "13.5px", color: "#5B6472", flexWrap: "wrap" }}>
                        <span style={{ display: "inline-flex", alignItems: "center", gap: "4px" }}><MapPin size={13} color="#1E73BE" /> {r.distance}</span>
                        <span style={{ display: "inline-flex", alignItems: "center", gap: "4px" }}><Clock size={13} color="#1E73BE" /> {r.duration}</span>
                      </div>}
                    </Link>
                  ))}
                </div>
              </>
            )}
          </div>
        </section>

        <section className="section-padding" style={{ paddingBottom: "24px" }}>
          <div className="container" style={{ maxWidth: "860px" }}>
            {otherCities.length > 0 && (
            <p style={{ fontSize: "15px", marginBottom: "28px" }}>
              Travelling on from {loc.name}? We also run private transfers in{" "}
              {otherCities.map((c, i) => (
                <span key={c.slug}>
                  {i > 0 && (i === otherCities.length - 1 ? " and " : ", ")}
                  <Link href={`/locations/${c.slug}/`} style={{ color: "#1E73BE", fontWeight: 600, textDecoration: "underline" }}>{c.name}</Link>
                </span>
              ))}
              . See <Link href="/routes/" style={{ color: "#1E73BE", fontWeight: 600, textDecoration: "underline" }}>all routes</Link> or <Link href="/pricing/" style={{ color: "#1E73BE", fontWeight: 600, textDecoration: "underline" }}>starting prices</Link>.
            </p>
            )}
            <BookingSteps />
            <RelatedContent places={[loc.name]} />
          </div>
        </section>

        <section style={{ backgroundColor: "#F6F7F9", borderTop: "1px solid #E7E9EE", padding: "64px 0" }}>
          <div className="container" style={{ maxWidth: "760px", margin: "0 auto" }}>
            <h2 style={{ textAlign: "center", marginBottom: "40px" }}>Frequently Asked Questions</h2>
            {loc.faqs.map(({ q, a }) => (
              <div key={q} style={{ marginBottom: "24px", paddingBottom: "24px", borderBottom: "1px solid #E7E9EE" }}>
                <h3 style={{ fontSize: "17px", color: "#14141A", marginBottom: "8px" }}>{q}</h3>
                <p style={{ fontSize: "15px", lineHeight: 1.7 }}>{a}</p>
              </div>
            ))}
          </div>
        </section>

        <section style={{ background: "var(--brand-gradient)", padding: "56px 0" }}>
          <div className="container" style={{ textAlign: "center" }}>
            <h2 style={{ color: "#fff", marginBottom: "14px" }}>Book a Taxi {pickupOnly ? "from" : "in"} {loc.name}</h2>
            <p style={{ color: "rgba(255,255,255,0.88)", marginBottom: "28px" }}>Send your pickup, destination and date and we&apos;ll reply with {onRequest ? "the fare for your trip" : "a fixed quote"}.</p>
            <a href={waUrl(quoteMsg)} target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ backgroundColor: "#fff", color: "#1E73BE", display: "inline-flex", gap: "8px", alignItems: "center" }}>
              <WhatsAppIcon size={18} /> {onRequest ? FARE_TXT.en.button : "WhatsApp +966 59 894 7503"}
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
