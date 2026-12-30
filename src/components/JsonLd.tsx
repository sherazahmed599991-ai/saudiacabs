import { FACEBOOK_URL, GOOGLE_BUSINESS_URL, INSTAGRAM_URL } from "@/lib/contact";
const BASE_URL = "https://www.saudiacabs.com";

export function LocalBusinessSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${BASE_URL}/#business`,
    name: "Saudia Cabs",
    description:
      "Private taxi service in Saudi Arabia: Umrah transportation, airport transfers, Makkah–Madinah transfers, Ziyarat tours, intercity and long-distance rides, and group packages. Booking enquiries accepted 24/7.",
    url: BASE_URL,
    logo: `${BASE_URL}/logo.jpeg`,
    telephone: "+966598947503",
    image: `${BASE_URL}/og-image.jpg`,
    // No street address or map point: this is a service-area business, so the
    // schema states where it operates (areaServed) and not a physical location.
    areaServed: [
      { "@type": "Country", name: "Saudi Arabia" },
      { "@type": "City", name: "Makkah" },
      { "@type": "City", name: "Madinah" },
      { "@type": "City", name: "Jeddah" },
      { "@type": "City", name: "Riyadh" },
      { "@type": "City", name: "Dammam" },
      { "@type": "City", name: "AlUla" },
      { "@type": "City", name: "Taif" },
      { "@type": "City", name: "Abha" },
      { "@type": "City", name: "Tabuk" },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Private taxi services in Saudi Arabia",
      itemListElement: [
        { name: "Umrah transportation", url: "/services/" },
        { name: "Makkah to Madinah private taxi", url: "/services/makkah-madinah-transfer/" },
        { name: "Airport transfers", url: "/services/airport-transfer/" },
        { name: "Ziyarat tours", url: "/services/ziyarat-tours/" },
        { name: "Intercity and long-distance transfers", url: "/routes/" },
        { name: "Group packages", url: "/services/group-packages/" },
      ].map((i) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: i.name, url: `${BASE_URL}${i.url}` },
      })),
    },
    sameAs: [`https://wa.me/966598947503`, FACEBOOK_URL, INSTAGRAM_URL, GOOGLE_BUSINESS_URL],
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+966598947503",
      contactType: "reservations",
      // Booking enquiries (WhatsApp and phone) are answered around the clock; this is
      // not a promise that a vehicle is free at every hour.
      hoursAvailable: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],
        opens: "00:00",
        closes: "23:59",
      },
      // The website and booking messages are offered in English and Arabic.
      availableLanguage: ["English", "Arabic"],
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function WebsiteSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${BASE_URL}/#website`,
    name: "Saudia Cabs",
    url: BASE_URL,
    publisher: { "@id": `${BASE_URL}/#business` },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function ServiceSchema({
  name,
  description,
  url,
  catalog,
}: {
  name: string;
  description: string;
  url: string;
  /** Optional list of the individual services this page links to (no prices). */
  catalog?: { name: string; url: string }[];
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: `${BASE_URL}${url}`,
    provider: {
      "@type": "LocalBusiness",
      name: "Saudia Cabs",
      "@id": `${BASE_URL}/#business`,
    },
    ...(catalog
      ? {
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name,
            itemListElement: catalog.map((c) => ({
              "@type": "Offer",
              itemOffered: { "@type": "Service", name: c.name, url: `${BASE_URL}${c.url}` },
            })),
          },
        }
      : {}),
    areaServed: [
      { "@type": "City", name: "Makkah" },
      { "@type": "City", name: "Madinah" },
      { "@type": "City", name: "Jeddah" },
      { "@type": "City", name: "Riyadh" },
      { "@type": "City", name: "Dammam" },
      { "@type": "City", name: "AlUla" },
      { "@type": "City", name: "Taif" },
      { "@type": "City", name: "Abha" },
      { "@type": "City", name: "Tabuk" },
    ],
    serviceType: "Transportation",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

/**
 * Service markup for one route page. Only facts the site already states:
 * the business, the two ends of the route, and a starting price when the
 * pricing page has one. No ratings, reviews or invented details.
 */
export function RouteServiceSchema({
  name,
  description,
  url,
  from,
  to,
  fromSar,
}: {
  name: string;
  description: string;
  url: string;
  from: string;
  to: string;
  fromSar?: number;
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "TaxiService",
    name,
    description,
    url: `${BASE_URL}${url}`,
    serviceType: "Private taxi transfer",
    provider: {
      "@type": "LocalBusiness",
      name: "Saudia Cabs",
      "@id": `${BASE_URL}/#business`,
      url: BASE_URL,
      telephone: "+966598947503",
    },
    areaServed: [
      { "@type": "Place", name: from },
      { "@type": "Place", name: to },
    ],
    ...(fromSar
      ? { offers: { "@type": "Offer", priceCurrency: "SAR", priceSpecification: { "@type": "PriceSpecification", priceCurrency: "SAR", minPrice: fromSar } } }
      : {}),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

/**
 * Service markup for a city service page (for example the Ziyarat pages).
 * Only the business, the city and, when the pricing page has one, a starting price.
 */
export function CityServiceSchema({
  name,
  description,
  url,
  city,
  serviceType,
  fromSar,
}: {
  name: string;
  description: string;
  url: string;
  city: string;
  serviceType: string;
  fromSar?: number;
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: `${BASE_URL}${url}`,
    serviceType,
    provider: {
      "@type": "LocalBusiness",
      name: "Saudia Cabs",
      "@id": `${BASE_URL}/#business`,
      url: BASE_URL,
      telephone: "+966598947503",
    },
    areaServed: { "@type": "City", name: city },
    ...(fromSar
      ? { offers: { "@type": "Offer", priceCurrency: "SAR", priceSpecification: { "@type": "PriceSpecification", priceCurrency: "SAR", minPrice: fromSar } } }
      : {}),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function BreadcrumbSchema({
  items,
}: {
  items: { name: string; url: string }[];
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${BASE_URL}${item.url}`,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function ArticleSchema({
  title,
  description,
  url,
  datePublished,
  dateModified,
  image,
}: {
  title: string;
  description: string;
  url: string;
  datePublished: string;
  dateModified?: string;
  /** Site-relative path to the article's own photo; falls back to the site image. */
  image?: string;
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    url: `${BASE_URL}${url}`,
    datePublished,
    dateModified: dateModified ?? datePublished,
    image: `${BASE_URL}${image ?? "/og-image.jpg"}`,
    author: { "@type": "Organization", name: "Saudia Cabs", "@id": `${BASE_URL}/#business` },
    publisher: { "@type": "Organization", name: "Saudia Cabs", "@id": `${BASE_URL}/#business` },
    mainEntityOfPage: `${BASE_URL}${url}`,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function FAQSchema({ faqs }: { faqs: { q: string; a: string }[] }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
