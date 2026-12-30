import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import { Plane, MapPin, ArrowLeftRight, Clock, Users, BadgeDollarSign, ArrowRight, Compass } from "lucide-react";
import { ServiceSchema, BreadcrumbSchema } from "@/components/JsonLd";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { waUrl } from "@/lib/contact";
import { fleet } from "@/lib/fleet";
import { getRoute } from "@/lib/routes";
import { locations } from "@/lib/locations";
import { OFFER_ON, offerFromSar } from "@/lib/offers";

export const metadata: Metadata = buildMetadata({
  title: "Umrah Taxi & Private Chauffeur Saudi Arabia | Saudia Cabs",
  absoluteTitle: "Umrah Taxi & Private Chauffeur Saudi Arabia | Saudia Cabs",
  description:
    "Umrah taxi and private chauffeur service in Saudi Arabia: airport transfers, Makkah–Madinah rides and Ziyarat tours. Book from abroad on WhatsApp.",
  path: "/services/",
  keywords: [
    "private taxi service saudi arabia",
    "umrah transportation",
    "airport taxi saudi arabia",
    "intercity private transfers saudi arabia",
    "long distance taxi service saudi arabia",
    "makkah and madinah ziyarat taxi",
    "umrah transportation services",
    "airport transfer makkah",
    "airport transfer madinah",
    "ziyarat tour makkah madinah",
    "makkah madinah transfer service",
    "group umrah transport",
    "umrah taxi saudi arabia",
    "pilgrims transport service",
  ],
});

const services = [
  {
    Icon: Plane,
    title: "Airport Transfer",
    href: "/services/airport-transfer/",
    description: "Private airport pickup and drop-off at Jeddah (KAIA), Madinah (MED), Riyadh (RUH), Dammam (DMM), AlUla and Taif airports. Send us your flight number when you book.",
    features: ["Flight number on booking", "Pickup point confirmed at booking", "Enquiries at any hour", "Fixed quote"],
  },
  {
    Icon: MapPin,
    title: "Ziyarat Tours",
    href: "/services/ziyarat-tours/",
    description: "Guided visits to all major holy sites in Makkah and Madinah with experienced local drivers who know every sacred location.",
    features: ["Masjid al-Haram", "Masjid an-Nabawi", "Jabal Uhud", "Quba Mosque & more"],
  },
  {
    Icon: ArrowLeftRight,
    title: "Makkah ↔ Madinah Transfer",
    href: "/services/makkah-madinah-transfer/",
    description: "Safe and reliable intercity travel between Makkah and Madinah. Direct routes, no unnecessary stops, at affordable prices.",
    features: ["Direct route", "AC vehicles", "Flexible timings", "Door to door"],
  },
  {
    Icon: Compass,
    title: "Miqat Transfer",
    href: "/services/miqat-transfer/",
    description: "We provide a Miqat stop at Dhul Hulaifah (Abyar Ali) on the Madinah to Makkah route. For other routes, ask us before you book.",
    features: ["Available on Madinah to Makkah", "Tell us when you book", "Price agreed before booking", "Not offered from Jeddah Airport to Makkah"],
  },
  {
    Icon: Clock,
    title: "24/7 Booking Enquiries",
    href: "/book-online/",
    description: "Send your trip details on WhatsApp at any hour. We reply and confirm availability for your date and time.",
    features: ["WhatsApp enquiries at any hour", "Online booking form", "Quote for your date and time", "Contact us for confirmation"],
  },
  {
    Icon: Users,
    title: "Group Packages",
    href: "/services/group-packages/",
    description: "Special packages for families and groups with spacious vehicles, planned around your dates and route.",
    features: ["Up to 18 passengers", "Trip planning on WhatsApp", "Group quotes", "Custom itinerary"],
  },
  {
    Icon: BadgeDollarSign,
    title: "Affordable Rates",
    href: "/book-online/",
    description: "Transparent pricing with no hidden charges. Get the best value for your Umrah journey with upfront quotes.",
    features: ["Fixed pricing", "No hidden fees", "Upfront quotes", "Starting fares on the pricing page"],
  },
];

const link = { color: "#1E73BE", fontWeight: 600, textDecoration: "underline" } as const;

/** The six main services, each pointing at its own page. */
const mainServices: { title: string; text: string; links: { label: string; href: string }[] }[] = [
  {
    title: "Private Taxi Service in Saudi Arabia",
    text: "A private vehicle and driver for your own group, booked on WhatsApp or online, with the fare agreed before you confirm. No shared shuttle stops.",
    links: [
      { label: "Book online", href: "/book-online/" },
      { label: "Pricing", href: "/pricing/" },
      { label: "Fleet", href: "/fleet/" },
    ],
  },
  {
    title: "Umrah Transportation",
    text: "Airport pickups, Makkah and Madinah transfers and Ziyarat for pilgrims. The Umrah taxi service is described in detail below.",
    links: [
      { label: "Makkah to Madinah taxi", href: "/routes/makkah-to-madinah/" },
      { label: "Miqat transfers", href: "/services/miqat-transfer/" },
    ],
  },
  {
    title: "Airport Taxi in Saudi Arabia",
    text: "Private pickups from Jeddah (KAIA), Madinah (MED), Riyadh (RUH), Dammam (DMM), AlUla and Taif airports to your hotel or onward destination.",
    links: [
      { label: "All airport transfers", href: "/services/airport-transfer/" },
      { label: "Jeddah Airport", href: "/services/airport-transfer/jeddah/" },
      { label: "Madinah Airport", href: "/services/airport-transfer/madinah/" },
      { label: "Riyadh Airport", href: "/services/airport-transfer/riyadh/" },
      { label: "Dammam Airport", href: "/services/airport-transfer/dammam/" },
    ],
  },
  {
    title: "Intercity Private Transfers",
    text: "Door-to-door rides between Saudi cities such as Jeddah, Makkah, Madinah, Taif and AlUla, with your own driver and vehicle.",
    links: [
      { label: "All routes", href: "/routes/" },
      { label: "Jeddah to Makkah", href: "/routes/jeddah-to-makkah/" },
      { label: "Jeddah to Madinah", href: "/routes/jeddah-to-madinah/" },
    ],
  },
  {
    title: "Makkah and Madinah Ziyarat Taxi",
    text: "A private vehicle and driver for visiting the holy sites in each city, with the stops planned around your group.",
    links: [
      { label: "Makkah Ziyarat", href: "/services/ziyarat-tours/makkah/" },
      { label: "Madinah Ziyarat", href: "/services/ziyarat-tours/madinah/" },
    ],
  },
  {
    title: "Long-Distance Taxi Service",
    text: "Long road journeys such as Riyadh to Jeddah or Riyadh to Makkah in a private vehicle, with departure time and stops agreed with your driver.",
    links: [
      { label: "Riyadh to Jeddah", href: "/routes/riyadh-to-jeddah/" },
      { label: "Riyadh to Dammam", href: "/routes/riyadh-to-dammam/" },
      { label: "Jeddah to Riyadh", href: "/routes/jeddah-to-riyadh/" },
      { label: "Long-distance guide", href: "/blog/long-distance-private-taxi-saudi-arabia/" },
    ],
  },
];

function routeFacts(slug: string): string {
  const r = getRoute(slug);
  return r?.distance ? `about ${r.distance.replace("≈ ", "")}, around ${r.duration.replace("≈ ", "")}` : "";
}

export default function ServicesPage() {
  return (
    <>
      <ServiceSchema
        name="Private Taxi and Umrah Transportation Services in Saudi Arabia"
        description="Private taxi service in Saudi Arabia: Umrah transportation, airport transfers, intercity and long-distance transfers, and Ziyarat taxi in Makkah and Madinah."
        url="/services/"
        catalog={[
          { name: "Umrah transportation", url: "/services/#umrah-taxi" },
          { name: "Airport taxi", url: "/services/airport-transfer/" },
          { name: "Makkah to Madinah private taxi", url: "/services/makkah-madinah-transfer/" },
          { name: "Makkah Ziyarat taxi", url: "/services/ziyarat-tours/makkah/" },
          { name: "Madinah Ziyarat taxi", url: "/services/ziyarat-tours/madinah/" },
          { name: "Intercity private transfers", url: "/routes/" },
          { name: "Miqat transfer", url: "/services/miqat-transfer/" },
          { name: "Group packages", url: "/services/group-packages/" },
        ]}
      />
      <BreadcrumbSchema items={[{ name: "Home", url: "/" }, { name: "Services", url: "/services/" }]} />
      <Header />
      <main id="main-content">
        <section style={{ background: "var(--brand-gradient)", padding: "64px 0 56px" }}>
          <div className="container">
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "12px" }}>
              <Link href="/" style={{ color: "rgba(255,255,255,0.7)", fontSize: "14px", textDecoration: "none" }}>Home</Link>
              <span style={{ color: "rgba(255,255,255,0.5)", fontSize: "14px" }}>/</span>
              <span style={{ color: "#fff", fontSize: "14px" }}>Services</span>
            </div>
            <h1 style={{ color: "#fff", fontSize: "42px", fontWeight: "700", marginBottom: "16px" }}>Umrah Taxi &amp; Private Transport Services in Saudi Arabia</h1>
            <p style={{ color: "rgba(255,255,255,0.85)", fontSize: "18px", maxWidth: "680px", lineHeight: "1.7", marginBottom: "24px" }}>
              Umrah taxi service, airport transfers, Ziyarat tours and intercity private transfers across Saudi Arabia. Send your trip details and we reply with a fixed quote.
            </p>
            <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
              <a href={waUrl("Salam, I want a quote for a private taxi service in Saudi Arabia")} target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
                <WhatsAppIcon size={17} /> Get a Quote on WhatsApp
              </a>
              <Link href="/book-online/" className="btn-outline" style={{ color: "#fff", borderColor: "rgba(255,255,255,0.7)" }}>
                Book Online
              </Link>
            </div>
          </div>
        </section>

        <section className="section-padding" style={{ paddingBottom: "32px" }}>
          <div className="container">
            <h2 style={{ textAlign: "center", marginBottom: "12px" }}>Our Private Taxi Services</h2>
            <p style={{ textAlign: "center", fontSize: "17px", color: "#5B6472", maxWidth: "720px", margin: "0 auto 36px" }}>
              Six ways we help you travel in Saudi Arabia. Each links to a page with the details for that service.
            </p>
            <div className="rg-3" style={{ display: "grid", gap: "24px" }}>
              {mainServices.map(({ title, text, links }) => (
                <article key={title} style={{ backgroundColor: "#fff", border: "1px solid #E7E9EE", borderRadius: "8px", padding: "26px 24px" }}>
                  <h3 style={{ fontSize: "18px", color: "#14141A", marginBottom: "10px" }}>{title}</h3>
                  <p style={{ fontSize: "15px", lineHeight: 1.7, color: "#5B6472", marginBottom: "14px" }}>{text}</p>
                  <p style={{ fontSize: "14.5px", display: "flex", flexWrap: "wrap", gap: "6px 16px" }}>
                    {links.map((l) => (
                      <Link key={l.href} href={l.href} style={link}>{l.label}</Link>
                    ))}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="umrah-taxi" className="section-padding" style={{ backgroundColor: "#F6F7F9", borderTop: "1px solid #E7E9EE", borderBottom: "1px solid #E7E9EE" }}>
          <div className="container" style={{ maxWidth: "920px" }}>
            <h2 style={{ marginBottom: "14px" }}>Umrah Taxi Service: Jeddah, Makkah and Madinah</h2>
            <p style={{ fontSize: "16.5px", lineHeight: 1.8, color: "#5B6472", marginBottom: "28px" }}>
              An Umrah trip usually has the same few legs: landing at the airport with luggage, reaching your hotel in Makkah,
              travelling on to Madinah, and visiting the holy sites. Our Umrah taxi service covers each leg with a private vehicle
              and driver, so your family or group stays together and nobody has to carry bags between buses.
            </p>

            <h3 style={{ fontSize: "20px", color: "#14141A", marginBottom: "8px" }}>Jeddah Airport to Makkah</h3>
            <p style={{ fontSize: "15.5px", lineHeight: 1.75, color: "#5B6472", marginBottom: "22px" }}>
              Most pilgrims fly into Jeddah (KAIA). Your driver takes you to your Makkah hotel on a drive of {routeFacts("jeddah-airport-to-makkah")}.
              Send your flight number, hotel name and number of bags and we confirm the vehicle. See the{" "}
              <Link href="/routes/jeddah-airport-to-makkah/" style={link}>Jeddah Airport to Makkah route</Link>,
              the <Link href="/routes/jeddah-to-makkah/" style={link}>Jeddah to Makkah taxi</Link> page, or the{" "}
              <Link href="/services/airport-transfer/jeddah/" style={link}>Jeddah Airport transfer service</Link>.
            </p>

            <h3 style={{ fontSize: "20px", color: "#14141A", marginBottom: "8px" }}>Makkah to Madinah private taxi</h3>
            <p style={{ fontSize: "15.5px", lineHeight: 1.75, color: "#5B6472", marginBottom: "22px" }}>
              The road between the two holy cities is {routeFacts("makkah-to-madinah")}. A private taxi leaves when your group is ready and
              takes everyone and their luggage in one vehicle.
              {OFFER_ON && <> A special offer on Makkah ↔ Madinah starts from SAR {offerFromSar}, one way, per vehicle; the pricing page lists the vehicles.</>}{" "}
              Read the <Link href="/routes/makkah-to-madinah/" style={link}>Makkah to Madinah taxi</Link> page, the{" "}
              <Link href="/services/makkah-madinah-transfer/" style={link}>Makkah–Madinah transfer service</Link> or our{" "}
              <Link href="/blog/makkah-to-madinah-by-road-guide/" style={link}>road guide</Link>.
            </p>

            <h3 style={{ fontSize: "20px", color: "#14141A", marginBottom: "8px" }}>Madinah to Makkah transfers</h3>
            <p style={{ fontSize: "15.5px", lineHeight: 1.75, color: "#5B6472", marginBottom: "22px" }}>
              Going the other way, we provide a Miqat stop at Dhul Hulaifah (Abyar Ali) on this
              route, so tell us when you book if you want it. Details are on the <Link href="/routes/madinah-to-makkah/" style={link}>Madinah to Makkah taxi</Link> page,
              the <Link href="/services/miqat-transfer/" style={link}>Miqat transfer</Link> page and in our{" "}
              <Link href="/blog/dhul-hulaifah-miqat-guide/" style={link}>Dhul Hulaifah guide</Link>.
            </p>

            <h3 style={{ fontSize: "20px", color: "#14141A", marginBottom: "8px" }}>Ziyarat in Makkah and Madinah</h3>
            <p style={{ fontSize: "15.5px", lineHeight: 1.75, color: "#5B6472", marginBottom: "22px" }}>
              A private Ziyarat vehicle lets you visit the sites at your own pace. See{" "}
              <Link href="/services/ziyarat-tours/makkah/" style={link}>Makkah Ziyarat</Link> and{" "}
              <Link href="/services/ziyarat-tours/madinah/" style={link}>Madinah Ziyarat</Link> for the sites and a sample itinerary
              for each city, or all <Link href="/services/ziyarat-tours/" style={link}>Ziyarat tours</Link>.
            </p>

            <h3 style={{ fontSize: "20px", color: "#14141A", marginBottom: "8px" }}>Private family and group transportation</h3>
            <p style={{ fontSize: "15.5px", lineHeight: 1.75, color: "#5B6472", marginBottom: "22px" }}>
              Families and Umrah groups travel together in one private vehicle, with seating from 4 to 18 passengers. For a larger
              party, we can arrange more than one vehicle. See{" "}
              <Link href="/services/group-packages/" style={link}>group packages</Link>, and our guides on{" "}
              <Link href="/blog/umrah-group-travel-guide/" style={link}>Umrah group travel</Link> and{" "}
              <Link href="/blog/private-taxi-vs-shared-transport-umrah/" style={link}>private versus shared transport</Link>.
            </p>

            <h3 style={{ fontSize: "20px", color: "#14141A", marginBottom: "10px" }}>Vehicle options</h3>
            <div style={{ overflowX: "auto", marginBottom: "14px" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "15px", backgroundColor: "#fff", border: "1px solid #E7E9EE" }}>
                <thead>
                  <tr style={{ backgroundColor: "#00008B", color: "#fff", textAlign: "left" }}>
                    <th style={{ padding: "10px 14px" }}>Vehicle</th>
                    <th style={{ padding: "10px 14px" }}>Passengers</th>
                    <th style={{ padding: "10px 14px" }}>Bags</th>
                    <th style={{ padding: "10px 14px" }}>Suited to</th>
                  </tr>
                </thead>
                <tbody>
                  {fleet.map((v) => (
                    <tr key={v.slug} style={{ borderTop: "1px solid #E7E9EE" }}>
                      <td style={{ padding: "10px 14px" }}><Link href={`/fleet/${v.slug}/`} style={link}>{v.name}</Link></td>
                      <td style={{ padding: "10px 14px" }}>{v.seats}</td>
                      <td style={{ padding: "10px 14px" }}>{v.luggage}</td>
                      <td style={{ padding: "10px 14px" }}>{v.idealFor[0]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p style={{ fontSize: "14.5px", color: "#5B6472", marginBottom: "26px" }}>
              Tell us your group size and bags and we confirm the right vehicle. Compare them on the <Link href="/fleet/" style={link}>fleet page</Link>.
            </p>

            <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
              <a href={waUrl("Salam, I want a quote for an Umrah taxi")} target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
                <WhatsAppIcon size={17} /> Get an Umrah Taxi Quote
              </a>
              <Link href="/book-online/" className="btn-outline">Book Online</Link>
            </div>
          </div>
        </section>

        <section className="section-padding">
          <div className="container">
            <h2 style={{ textAlign: "center", marginBottom: "36px" }}>More Services and Options</h2>
            <div className="rg-3" style={{ display: "grid", gap: "28px" }}>
              {services.map(({ Icon, title, href, description, features }) => (
                <div key={title} style={{ backgroundColor: "#fff", border: "1px solid #E7E9EE", borderRadius: "8px", padding: "32px 28px" }}>
                  <div style={{ width: "52px", height: "52px", backgroundColor: "#EEF1FF", borderRadius: "12px", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "20px" }}>
                    <Icon size={26} color="#1E73BE" />
                  </div>
                  <h3 style={{ fontSize: "20px", marginBottom: "12px", color: "#14141A" }}>{title}</h3>
                  <p style={{ fontSize: "15px", lineHeight: "1.7", color: "#5B6472", marginBottom: "20px" }}>{description}</p>
                  <ul style={{ listStyle: "none", padding: 0, margin: "0 0 20px 0" }}>
                    {features.map((f) => (
                      <li key={f} style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "14px", color: "#14141A", marginBottom: "8px" }}>
                        <span style={{ width: "6px", height: "6px", backgroundColor: "#1E73BE", borderRadius: "50%", flexShrink: 0 }} />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link href={href} style={{ display: "inline-flex", alignItems: "center", gap: "6px", color: "#1E73BE", fontSize: "14px", fontWeight: "600", textDecoration: "none" }}>
                    Learn more <ArrowRight size={14} />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section style={{ borderTop: "1px solid #E7E9EE", padding: "48px 0" }}>
          <div className="container" style={{ textAlign: "center" }}>
            <h2 style={{ fontSize: "26px", marginBottom: "12px" }}>Taxi Service by City</h2>
            <p style={{ fontSize: "16px", color: "#5B6472", maxWidth: "640px", margin: "0 auto 20px" }}>
              Each city page lists the local services, airport details and popular routes from that city.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", justifyContent: "center" }}>
              {locations.map((l) => (
                <Link key={l.slug} href={`/locations/${l.slug}/`} style={{ display: "inline-block", padding: "8px 16px", border: "1px solid #E7E9EE", borderRadius: "42px", backgroundColor: "#fff", color: "#14141A", fontSize: "14px", textDecoration: "none" }}>
                  Taxi {l.slug === "dammam" ? "from" : "in"} {l.name}
                </Link>
              ))}
              <Link href="/locations/" style={{ display: "inline-block", padding: "8px 16px", border: "1px solid #1E73BE", borderRadius: "42px", color: "#1E73BE", fontSize: "14px", fontWeight: 600, textDecoration: "none" }}>
                All locations
              </Link>
            </div>
          </div>
        </section>

        <section style={{ backgroundColor: "#F6F7F9", borderTop: "1px solid #E7E9EE", padding: "64px 0" }}>
          <div className="container" style={{ textAlign: "center" }}>
            <h2 style={{ marginBottom: "16px" }}>Ready to Book?</h2>
            <p style={{ fontSize: "17px", color: "#5B6472", marginBottom: "32px" }}>Contact us now and we will arrange everything for you.</p>
            <div style={{ display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap" }}>
              <Link href="/book-online/" style={{ display: "inline-flex", alignItems: "center", gap: "8px", backgroundColor: "#16866B", color: "#fff", fontSize: "16px", fontWeight: "600", padding: "14px 36px", borderRadius: "42px", textDecoration: "none" }}>
                Book Now <ArrowRight size={18} />
              </Link>
              <a href={waUrl("Salam, I want a fixed quote")} target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
                <WhatsAppIcon size={17} /> Quote on WhatsApp
              </a>
              <Link href="/fleet/" style={{ display: "inline-flex", alignItems: "center", gap: "8px", backgroundColor: "transparent", color: "#1E73BE", fontSize: "16px", fontWeight: "500", padding: "13px 35px", borderRadius: "42px", textDecoration: "none", border: "2px solid #1E73BE" }}>
                View Our Fleet <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
