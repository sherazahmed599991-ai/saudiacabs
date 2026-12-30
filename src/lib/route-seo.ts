// Search titles and descriptions for the route pages. Kept apart from the route
// content so the wording can be tuned without touching the pages themselves.
//
// Wording rules: the plain route name plus "Taxi" comes first (that is what people
// type); Mecca / Medina / Madina appear once, where a pilgrim would naturally use
// them. Prices come from the pricing page (routeFromSar) and nowhere else, so
// there is one source of truth.

import { formatFrom, routeFromSar } from "@/lib/pricing";
import type { Route } from "@/lib/routes";

export type RouteSeo = { title: string; description: string };

const SEO: Record<string, RouteSeo> = {
  "jeddah-airport-to-makkah": {
    title: "Jeddah Airport to Makkah Taxi | KAIA to Mecca Transfer",
    description:
      "Private taxi from Jeddah Airport (KAIA) to Makkah (Mecca): about 80–95 km, 60–90 minutes. Fixed quote. WhatsApp enquiries 24/7.",
  },
  "jeddah-airport-to-madinah": {
    title: "Jeddah Airport to Madinah Taxi | KAIA to Medina Transfer",
    description:
      "Private taxi from Jeddah Airport (KAIA) to Madinah (Medina): about 400–430 km, 4–5 hours, door to door with prayer stops. Fixed quote on WhatsApp, 24/7.",
  },
  "makkah-to-madinah": {
    title: "Makkah to Madinah Taxi | Mecca to Medina Private Car",
    description:
      "Makkah Madina taxi: a private car between Makkah (Mecca) and Madinah (Medina), about 450 km and 4–5 hours, for 1 to 18 passengers. Fixed quote, WhatsApp 24/7.",
  },
  "madinah-to-makkah": {
    title: "Madinah to Makkah Taxi | Madina Makkah Private Car",
    description:
      "Private taxi from Madinah (Medina) to Makkah (Mecca) with a Miqat stop available at Dhul Hulaifah. About 450 km, 4–5 hours. WhatsApp 24/7.",
  },
  "jeddah-to-madinah": {
    title: "Jeddah to Madinah Taxi | Jeddah to Medina Private Car",
    description:
      "Private taxi from anywhere in Jeddah, your hotel, home or the airport, to Madinah (Medina): about 400–430 km, 4–5 hours. Fixed quote on WhatsApp, 24/7.",
  },
  "madinah-to-jeddah": {
    title: "Madinah to Jeddah Taxi | Medina to Jeddah Private Car",
    description:
      "Private taxi from your Madinah (Medina) hotel to anywhere in Jeddah or King Abdulaziz Airport, about 400–430 km, timed for your flight. WhatsApp 24/7.",
  },
  "makkah-to-jeddah-airport": {
    title: "Makkah to Jeddah Airport Taxi | Mecca to KAIA Transfer",
    description:
      "Private taxi from your Makkah (Mecca) hotel to Jeddah Airport (KAIA): about 80–95 km, 60–90 minutes, timed for your flight. WhatsApp enquiries 24/7.",
  },
  "jeddah-to-makkah": {
    title: "Jeddah to Makkah Taxi | Jeddah to Mecca Private Car",
    description:
      "Private taxi from anywhere in Jeddah, your hotel, home or the airport, to Makkah (Mecca): about 75–95 km, around an hour. Fixed quote on WhatsApp, 24/7.",
  },
  "makkah-to-jeddah": {
    title: "Makkah to Jeddah Taxi | Mecca to Jeddah Private Car",
    description:
      "Private taxi from your Makkah (Mecca) hotel to any address in Jeddah after Umrah or for a family visit: about 75–95 km. Fixed quote on WhatsApp, 24/7.",
  },
  "jeddah-to-riyadh": {
    title: "Jeddah to Riyadh Taxi | Private Car Across the Kingdom",
    description:
      "Private taxi from Jeddah to Riyadh, door to door with your luggage, for families, groups and business travellers. Contact us for the latest quotation.",
  },
  "makkah-to-taif": {
    title: "Makkah to Taif Taxi | Private Car from Mecca to Taif",
    description:
      "Private taxi from Makkah (Mecca) up the Al Hada mountain road to Taif: about 85–95 km, 1.5–2 hours. One way or a same-day return. Fixed quote on WhatsApp.",
  },
  "jeddah-to-taif": {
    title: "Jeddah to Taif Taxi | Private Car Transfer",
    description:
      "Private taxi from Jeddah or Jeddah Airport to Taif: about 160–170 km, 2–2.5 hours, for families and groups. Fixed quote on WhatsApp, enquiries 24/7.",
  },
  "madinah-to-alula": {
    title: "Madinah to AlUla Taxi | Private Car from Medina",
    description:
      "Private long-distance taxi from Madinah (Medina) to AlUla: about 350–400 km, 4–5 hours, for visitors to Hegra and the Old Town. Fixed quote on WhatsApp, 24/7.",
  },
  "riyadh-to-makkah": {
    title: "Riyadh to Makkah Private Taxi | Riyadh to Mecca",
    description:
      "Private taxi from Riyadh to Makkah (Mecca), direct from your address to your hotel with prayer and rest stops. Fare on request on WhatsApp, 24/7.",
  },
  "riyadh-to-jeddah": {
    title: "Riyadh to Jeddah Taxi | Private Car, Door to Door",
    description:
      "Private taxi from Riyadh to Jeddah, door to door with your luggage. Fare on request, agreed on WhatsApp before you book. Enquiries 24/7.",
  },
  "riyadh-to-madinah": {
    title: "Riyadh to Madinah Taxi | Private Car to Medina",
    description:
      "Private taxi from Riyadh to Madinah (Medina), door to door from your address to your hotel, for families and groups. Request your fare on WhatsApp, 24/7.",
  },
  "riyadh-to-dammam": {
    title: "Riyadh to Dammam Taxi | Private Car, Direct",
    description:
      "Private taxi from Riyadh to Dammam, direct to your address or Dammam Airport (DMM). Request your fare on WhatsApp.",
  },
  "dammam-to-riyadh": {
    title: "Dammam to Riyadh Taxi | Private Car, Direct Pickup",
    description:
      "Private taxi from Dammam to Riyadh with pickup at your address in Dammam or at Dammam Airport (DMM). Request your fare on WhatsApp.",
  },
  "dammam-to-makkah": {
    title: "Dammam to Makkah Taxi | Private Car to Mecca",
    description:
      "Private taxi from Dammam to Makkah (Mecca) with pickup at your address or Dammam Airport, for families and groups. Ask for your fare on WhatsApp.",
  },
  "dammam-to-madinah": {
    title: "Dammam to Madinah Taxi | Private Car to Medina",
    description:
      "Private taxi from Dammam to Madinah (Medina): one vehicle from your address or Dammam Airport to your hotel. Ask for your fare on WhatsApp, 24/7.",
  },
  "abu-dhabi-to-riyadh": {
    title: "Abu Dhabi to Riyadh Taxi | Private Transfer – Saudia Cabs",
    description:
      "Book a private Abu Dhabi to Riyadh taxi via Ghuwaifat–Al Batha. Comfortable vehicles, door-to-door transfers and fixed quotes. Contact Saudia Cabs on WhatsApp.",
  },
  "jeddah-hotel-to-jeddah-airport": {
    title: "Jeddah Hotel to Airport Taxi | Private Departure Transfer",
    description:
      "Private taxi from your Jeddah hotel to King Abdulaziz Airport (KAIA), about 20–40 km, timed for your flight. WhatsApp enquiries 24/7.",
  },
};

export function routeSeo(route: Route): RouteSeo {
  const fromSar = formatFrom(routeFromSar(route.slug));
  const hit = SEO[route.slug];
  if (hit) {
    // A price appears only when the pricing page has one; otherwise the sentence is dropped.
    const price = fromSar ? `Starting ${fromSar.charAt(0).toLowerCase()}${fromSar.slice(1)}. ` : "";
    return { title: hit.title, description: hit.description.replace("{price}", price) };
  }
  // Cross-border and any other route.
  return {
    title: `${route.from} to ${route.to} Taxi | Private Cross-Border Ride`,
    description: `Private taxi from ${route.from} to ${route.to} by road: ${route.distance}, ${route.duration}. Arranged on request; send passport details early. WhatsApp 24/7.`,
  };
}
