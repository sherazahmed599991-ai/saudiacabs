import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { CheckCircle, Clock, MapPin, Car } from "lucide-react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { BreadcrumbSchema, FAQSchema, RouteServiceSchema } from "@/components/JsonLd";
import { BookingSteps, RelatedContent } from "@/components/BookingSteps";
import { buildMetadata } from "@/lib/seo";
import { getRoute, routes, routeTitle } from "@/lib/routes";
import { getLocation } from "@/lib/locations";
import { waUrl } from "@/lib/contact";
import { routeImage } from "@/lib/route-images";
import { RouteOfferBanner } from "@/components/offers/OfferBanner";
import { offerFor, offerFromSar } from "@/lib/offers";
import { routeSeo } from "@/lib/route-seo";
import { routeSections } from "@/lib/route-content";
import { renderInline } from "@/components/blog/RichText";
import { formatFrom, routeFromSar } from "@/lib/pricing";
import { routeExtras } from "@/lib/route-extras";
import RouteVehicleCards from "@/components/RouteVehicleCards";

export const dynamicParams = false;

export function generateStaticParams() {
  return routes.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const route = getRoute(slug);
  if (!route) return {};

  const { title, description } = routeSeo(route);
  return buildMetadata({
    title,
    // Titles that would pass about 60 characters with the " | Saudia Cabs" suffix go without it.
    absoluteTitle: title.length + 14 > 60 ? title : undefined,
    description,
    path: `/routes/${route.slug}/`,
    keywords: [`${route.from} to ${route.to}`, `${route.from} to ${route.to} taxi`, `${route.to} private transfer`],
  });
}

export default async function RoutePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const route = getRoute(slug);
  if (!route) notFound();

  const name = routeTitle(route);
  const photo = routeImage(route.slug);
  const startSar = routeFromSar(route.slug);
  const seo = routeSeo(route);
  const offer = offerFor(route.slug);
  const quoteMsg = `Salam, I need a quote for a private transfer from ${route.from} to ${route.to}.`;
  // Return journey, when we publish one (e.g. Makkah to Madinah <-> Madinah to Makkah).
  const reverse = routes.find((r) => r.from === route.to && r.to === route.from);
  const relatedList = (route.related ?? []).filter((r) => r.href !== `/routes/${reverse?.slug}/`);
  const extras = routeExtras[route.slug];
  const enquiryMsg = extras?.enquiryMsg ?? "";
  const cities = route.locationSlugs.map(getLocation).filter((l): l is NonNullable<typeof l> => !!l);

  return (
    <>
      <BreadcrumbSchema items={[
        { name: "Home", url: "/" },
        { name: "Routes", url: "/routes/" },
        { name: name, url: `/routes/${route.slug}/` },
      ]} />
      <FAQSchema faqs={route.faqs} />
      <RouteServiceSchema name={`${name} taxi`} description={seo.description} url={`/routes/${route.slug}/`} from={route.from} to={route.to} fromSar={startSar} />
      <Header />
      <main id="main-content" style={{ flex: 1 }}>
        {offer && <RouteOfferBanner offer={offer} />}
        <section className={photo ? "route-hero" : undefined} style={{ background: "var(--brand-gradient)", padding: photo ? "96px 0 80px" : "64px 0 56px", position: "relative", overflow: "hidden" }}>
          {photo && (
            <>
              <Image src={photo.src} alt="" fill priority sizes="(max-width: 700px) 150vw, 100vw" className="route-bg" style={{ objectFit: "cover", objectPosition: photo.position, ["--z" as string]: String(photo.zoom ?? 1) }} />
              <div aria-hidden="true" style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(20,20,26,0.72) 0%, rgba(28,34,48,0.5) 50%, rgba(20,20,26,0.85) 100%)" }} />
            </>
          )}
          <div className="container" style={{ position: "relative" }}>
            <div style={{ display: "flex", gap: "8px", marginBottom: "14px", flexWrap: "wrap", fontSize: "14px" }}>
              <Link href="/" style={{ color: "rgba(255,255,255,0.75)" }}>Home</Link>
              <span style={{ color: "rgba(255,255,255,0.5)" }}>/</span>
              <Link href="/routes/" style={{ color: "rgba(255,255,255,0.75)" }}>Routes</Link>
              <span style={{ color: "rgba(255,255,255,0.5)" }}>/</span>
              <span style={{ color: "#fff" }}>{name}</span>
            </div>
            <h1 style={{ color: "#fff", marginBottom: "16px" }}>{name} Taxi — Private Transfer</h1>
            <p style={{ color: "rgba(255,255,255,0.88)", fontSize: "18px", maxWidth: "680px", lineHeight: 1.75, marginBottom: "24px" }}>
              {route.summary}
            </p>
            <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
              <a href={waUrl(quoteMsg)} target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
                <WhatsAppIcon size={17} /> Get a Fixed Quote
              </a>
              <Link href="/book-online/" className="btn-outline" style={{ color: "#fff", borderColor: "rgba(255,255,255,0.7)" }}>
                Book Online
              </Link>
              {extras && (
                <a href={waUrl(enquiryMsg)} target="_blank" rel="noopener noreferrer" className="btn-outline" style={{ color: "#fff", borderColor: "rgba(255,255,255,0.7)" }}>
                  <WhatsAppIcon size={17} /> WhatsApp Enquiry
                </a>
              )}
            </div>
            {extras && <p style={{ color: "rgba(255,255,255,0.85)", fontSize: "14.5px", marginTop: "14px" }}>{extras.crossBorderNote}</p>}
          </div>
        </section>

        <section className="section-padding">
          <div className="container" style={{ maxWidth: "860px" }}>
            <div className="rg-3 route-facts" style={{ display: "grid", gap: "16px", marginBottom: "40px" }}>
              {[
                { Icon: MapPin, label: "Distance", value: route.distance },
                { Icon: Clock, label: "Travel time", value: route.duration },
                { Icon: Car, label: "Price", value: offer ? `Special offer from SAR ${offerFromSar}` : route.fromPrice ? `From ${route.fromPrice}` : startSar ? (formatFrom(startSar) ?? "Contact us for the latest quotation") : "Contact us for the latest quotation" },
              ].map(({ Icon, label, value }) => (
                <div key={label} style={{ border: "1px solid #E7E9EE", borderRadius: "8px", padding: "18px", backgroundColor: "#F6F7F9" }}>
                  <Icon size={18} color="#1E73BE" />
                  <div style={{ fontSize: "13px", color: "#5B6472", margin: "8px 0 2px" }}>{label}</div>
                  <div style={{ fontSize: "16px", fontWeight: 600, color: "#14141A" }}>{value}</div>
                </div>
              ))}
            </div>
            <p style={{ fontSize: "13.5px", marginBottom: "36px" }}>
              Distances and times are approximate road figures and vary with traffic, season and the exact pickup and drop-off points.
              {extras && " Border waiting time is additional and variable, so actual travel time also depends on border conditions."}
            </p>

            <h2 style={{ fontSize: "26px", marginBottom: "16px" }}>Tips for this journey</h2>
            <div style={{ display: "grid", gap: "12px", marginBottom: "36px" }}>
              {route.tips.map((t) => (
                <div key={t} style={{ display: "flex", gap: "12px" }}>
                  <CheckCircle size={20} color="#1E73BE" style={{ flexShrink: 0, marginTop: "2px" }} />
                  <p style={{ fontSize: "15.5px" }}>{t}</p>
                </div>
              ))}
            </div>

            {extras && (
              <section style={{ marginBottom: "36px" }}>
                <h2 style={{ fontSize: "26px", marginBottom: "12px" }}>{extras.border.heading}</h2>
                {extras.border.paragraphs?.map((p) => (
                  <p key={p} style={{ marginBottom: "12px" }}>{p}</p>
                ))}
                <ul style={{ paddingLeft: "22px", listStyle: "disc", display: "grid", gap: "8px", margin: "12px 0" }}>
                  {extras.border.bullets?.map((b) => {
                    const m = b.match(/^\*\*(.+?)\*\*\s*(.*)$/);
                    return <li key={b}>{m ? (<><strong>{m[1]}</strong> {m[2]}</>) : b}</li>;
                  })}
                </ul>
                <p style={{ marginTop: "12px" }}>
                  Border and insurance fees are set by the authorities and insurers and change, so we do not quote them here. Entry rules depend on nationality, residency and vehicle ownership. Check the current official requirements before you travel, for example with the UAE Federal Authority for Identity, Citizenship, Customs and Port Security (ICP) and Saudi Arabia&apos;s Ministry of Foreign Affairs visa portal.
                </p>
              </section>
            )}

            <h2 style={{ fontSize: "26px", marginBottom: "12px" }}>{extras ? "Choose your vehicle" : "Choosing a vehicle"}</h2>
            {extras ? (
              <>
                <p style={{ marginBottom: "4px" }}>{extras.vehicleIntro}</p>
                <RouteVehicleCards slugs={extras.vehicles} blurbs={extras.vehicleBlurbs} route={name} />
                <p style={{ marginBottom: "36px" }}>
                  See the <Link href="/fleet/" style={{ color: "#1E73BE", fontWeight: 600, textDecoration: "underline" }}>full fleet</Link> for every vehicle, including the Ford Taurus and the 18-seat Toyota Coaster.
                </p>
              </>
            ) : (
              <>
                <p style={{ marginBottom: "12px" }}>{route.vehicleAdvice}</p>
                <p style={{ marginBottom: "36px" }}>
                  See the <Link href="/fleet/" style={{ color: "#1E73BE", fontWeight: 600, textDecoration: "underline" }}>full fleet</Link> and tell us your group size and luggage when you ask for a quote.
                </p>
              </>
            )}

            {(routeSections[route.slug] ?? []).map((s) => (
              <section key={s.heading} style={{ marginBottom: "36px" }}>
                <h2 style={{ fontSize: "26px", marginBottom: "12px" }}>{s.heading}</h2>
                {s.paragraphs?.map((p) => (
                  <p key={p} style={{ marginBottom: "12px" }}>{renderInline(p)}</p>
                ))}
                {s.table && (
                  <div style={{ overflowX: "auto", margin: "16px 0" }}>
                    <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "14.5px", minWidth: "560px" }}>
                      <thead>
                        <tr>
                          {s.table.head.map((h) => (
                            <th key={h} style={{ textAlign: "left", padding: "10px 12px", backgroundColor: "#00008B", color: "#fff", fontWeight: 600 }}>{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {s.table.rows.map((r) => (
                          <tr key={r[0]}>
                            {r.map((c, i) => (
                              <td key={i} style={{ padding: "10px 12px", border: "1px solid #E7E9EE", verticalAlign: "top", fontWeight: i === 0 ? 600 : 400, color: i === 0 ? "#14141A" : undefined }}>{c}</td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
                {s.bullets && (
                  <ul style={{ paddingLeft: "22px", listStyle: "disc", display: "grid", gap: "8px" }}>
                    {s.bullets.map((b) => (
                      <li key={b}>{renderInline(b)}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            <BookingSteps />

            {extras && (
              <section className="route-book" aria-label="Book this transfer">
                <h2>{extras.bookingHeading}</h2>
                <p>{extras.bookingText}</p>
                <div className="route-book-actions">
                  <a href={waUrl(quoteMsg)} target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
                    <WhatsAppIcon size={17} /> Get a Fixed Quote
                  </a>
                  <Link href="/book-online/" className="btn-gold-solid">Book Online</Link>
                  <a href={waUrl(enquiryMsg)} target="_blank" rel="noopener noreferrer" className="btn-outline" style={{ color: "#fff", borderColor: "rgba(255,255,255,0.7)" }}>
                    <WhatsAppIcon size={17} /> WhatsApp Enquiry
                  </a>
                </div>
              </section>
            )}

            {(relatedList.length || reverse || cities.length) ? (
              <>
                <h2 style={{ fontSize: "26px", marginBottom: "12px" }}>Related</h2>
                <ul style={{ paddingLeft: "20px", marginBottom: "12px", display: "grid", gap: "8px" }}>
                  {reverse && (
                    <li><Link href={`/routes/${reverse.slug}/`} style={{ color: "#1E73BE", fontWeight: 600, textDecoration: "underline" }}>Return journey: {routeTitle(reverse)} taxi</Link></li>
                  )}
                  {relatedList.map((r) => (
                    <li key={r.href}><Link href={r.href} style={{ color: "#1E73BE", fontWeight: 600, textDecoration: "underline" }}>{r.label}</Link></li>
                  ))}
                  {cities.map((c) => (
                    <li key={c.slug}><Link href={`/locations/${c.slug}/`} style={{ color: "#1E73BE", fontWeight: 600, textDecoration: "underline" }}>Taxi service in {c.name}</Link></li>
                  ))}
                </ul>
              </>
            ) : null}

            <RelatedContent places={[route.from, route.to]} excludeRoute={route.slug} />
          </div>
        </section>

        <section style={{ backgroundColor: "#F6F7F9", borderTop: "1px solid #E7E9EE", padding: "64px 0" }}>
          <div className="container" style={{ maxWidth: "760px", margin: "0 auto" }}>
            <h2 style={{ textAlign: "center", marginBottom: "40px" }}>Frequently Asked Questions</h2>
            {route.faqs.map(({ q, a }) => (
              <div key={q} style={{ marginBottom: "24px", paddingBottom: "24px", borderBottom: "1px solid #E7E9EE" }}>
                <h3 style={{ fontSize: "17px", color: "#14141A", marginBottom: "8px" }}>{q}</h3>
                <p style={{ fontSize: "15px", lineHeight: 1.7 }}>{a}</p>
              </div>
            ))}
          </div>
        </section>

        <section style={{ background: "var(--brand-gradient)", padding: "56px 0" }}>
          <div className="container" style={{ textAlign: "center" }}>
            <h2 style={{ color: "#fff", marginBottom: "14px" }}>Book {name}</h2>
            <p style={{ color: "rgba(255,255,255,0.88)", marginBottom: "28px" }}>Send your date, passengers and luggage and we&apos;ll reply with a fixed quote.</p>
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
