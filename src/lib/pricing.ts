// Starting prices shown on /pricing/.
//
// HOW TO EDIT: set `fromSar` to the lowest price in Saudi riyals you are happy
// to advertise, e.g. fromSar: 250. Rows without a number show "Get a quote".
// Only publish amounts you will honour: the page says they are starting
// prices and the final fare is agreed on WhatsApp before booking.

import { fleet } from "@/lib/fleet";
import { OFFER_ON, OFFER_VEHICLES, offerFromSar } from "@/lib/offers";

export type PriceRow = {
  key: string;
  label: string;
  detail: string;
  /** Starting price in SAR. Leave undefined to show "Get a quote". */
  fromSar?: number;
  /** Riyadh and Dammam services: show "Fare on Request" and a pre-filled WhatsApp message. */
  onRequest?: boolean;
  href: string;
  /** Optional picture shown beside the row (vehicles). */
  image?: string;
  /** Optional small label next to the title, e.g. "Special offer". */
  badge?: string;
};

/** One row per vehicle in the fleet. Add `fromSar` per vehicle slug here. */
const VEHICLE_FROM_SAR: Record<string, number | undefined> = {
  "toyota-camry": 100,
  "ford-taurus": 150,
  "hyundai-staria": 150,
  "gmc-yukon": 250,
  "toyota-hiace": 200,
  "toyota-coaster": 300,
};

export const vehiclePrices: PriceRow[] = fleet.map((v) => ({
  key: v.slug,
  label: v.name,
  detail: `${v.seats} seats, ${v.luggage} bags of luggage, air-conditioned. Best for: ${v.idealFor[0].charAt(0).toLowerCase()}${v.idealFor[0].slice(1)}.`,
  fromSar: VEHICLE_FROM_SAR[v.slug],
  href: `/fleet/${v.slug}/`,
  image: v.src,
}));

/**
 * Madinah transfers that carry the special offer. The prices come from the offer
 * settings (offers.ts), so this page, the route pages and the homepage always
 * agree. With the offer switched off, Makkah ↔ Madinah falls back to "get a
 * quote" rather than showing an old figure.
 */
function madinahOfferRows(): PriceRow[] {
  if (!OFFER_ON) {
    return [
      { key: "makkah-madinah", label: "Makkah ↔ Madinah transfer", detail: "A direct private intercity transfer, about 4–5 hours by road. Contact us for the latest quotation.", fromSar: undefined, href: "/services/makkah-madinah-transfer/" },
    ];
  }
  const detail = `One way, per vehicle: ${OFFER_VEHICLES.map((v) => `${v.name} SAR ${v.sar}`).join(" · ")}. About 4–5 hours by road.`;
  return [
    { key: "makkah-madinah", label: "Makkah ↔ Madinah transfer", badge: "Special offer", detail, fromSar: offerFromSar, href: "/services/makkah-madinah-transfer/" },
    { key: "jeddah-madinah", label: "Jeddah ↔ Madinah transfer", badge: "Special offer", detail, fromSar: offerFromSar, href: "/routes/jeddah-to-madinah/" },
  ];
}

/** Starting price per kind of trip. */
export const tripPrices: PriceRow[] = [
  { key: "airport", label: "Airport transfers", detail: "Pickup or drop-off at Jeddah, Madinah, AlUla or Taif airport.", fromSar: 200, href: "/services/airport-transfer/" },
  ...madinahOfferRows(),
  { key: "ziyarat", label: "Ziyarat day trip", detail: "A private guided tour of the holy sites in Makkah or Madinah.", fromSar: 175, href: "/services/ziyarat-tours/" },
  { key: "miqat", label: "Miqat transfer", detail: "A Miqat stop at Dhul Hulaifah (Abyar Ali) is available on the Madinah to Makkah route. Ask us whether there is a charge.", fromSar: undefined, href: "/services/miqat-transfer/" },
  { key: "airport-riyadh", label: "Riyadh Airport transfers", detail: "Pickup or drop-off at King Khalid International Airport (RUH).", onRequest: true, href: "/services/airport-transfer/riyadh/" },
  { key: "airport-dammam", label: "Dammam Airport transfers", detail: "Pickup or drop-off at King Fahd International Airport (DMM).", onRequest: true, href: "/services/airport-transfer/dammam/" },
  { key: "riyadh-makkah", label: "Riyadh to Makkah", detail: "A private road transfer from the capital to Makkah.", onRequest: true, href: "/routes/riyadh-to-makkah/" },
  { key: "riyadh-madinah", label: "Riyadh to Madinah", detail: "A private road transfer from Riyadh to Madinah.", onRequest: true, href: "/routes/riyadh-to-madinah/" },
  { key: "riyadh-jeddah", label: "Riyadh to Jeddah", detail: "A private road transfer between the capital and Jeddah.", onRequest: true, href: "/routes/riyadh-to-jeddah/" },
  { key: "riyadh-dammam", label: "Riyadh to Dammam", detail: "A private road transfer from the capital to Dammam.", onRequest: true, href: "/routes/riyadh-to-dammam/" },
  { key: "dammam-riyadh", label: "Dammam to Riyadh", detail: "A private road transfer from Dammam to the capital.", onRequest: true, href: "/routes/dammam-to-riyadh/" },
  { key: "dammam-makkah", label: "Dammam to Makkah", detail: "A private long-distance transfer from Dammam to Makkah.", onRequest: true, href: "/routes/dammam-to-makkah/" },
  { key: "dammam-madinah", label: "Dammam to Madinah", detail: "A private long-distance transfer from Dammam to Madinah.", onRequest: true, href: "/routes/dammam-to-madinah/" },
  { key: "intercity", label: "Other intercity routes", detail: "Taif, AlUla and other cities across Saudi Arabia.", fromSar: undefined, href: "/routes/" },
  { key: "gcc", label: "Cross-border trips", detail: "UAE, Qatar, Bahrain and Kuwait by road, arranged on request.", fromSar: undefined, href: "/routes/" },
];

export function formatFrom(sar?: number): string | null {
  return typeof sar === "number" && sar > 0 ? `From SAR ${sar.toLocaleString("en-US")}` : null;
}

export function formatFromAr(sar?: number): string | null {
  return typeof sar === "number" && sar > 0 ? `ابتداءً من ${sar.toLocaleString("en-US")} ر.س` : null;
}

/**
 * Starting price (SAR) for a route page, taken from the pricing table above so
 * the two can never disagree. Only rows that link to that exact route page count.
 */
export function routeFromSar(slug: string): number | undefined {
  return tripPrices.find((p) => p.href === `/routes/${slug}/`)?.fromSar;
}

/** Starting price (SAR) for a vehicle, by its English name as used on the fleet page. */
export function vehicleFromSar(name: string): number | undefined {
  return vehiclePrices.find((v) => v.label === name)?.fromSar;
}
