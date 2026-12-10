// Starting prices shown on /pricing/.
//
// HOW TO EDIT: set `fromSar` to the lowest price in Saudi riyals you are happy
// to advertise, e.g. fromSar: 250. Rows without a number show "Get a quote".
// Only publish amounts you will honour: the page says they are starting
// prices and the final fare is agreed on WhatsApp before booking.

import { fleet } from "@/lib/fleet";

export type PriceRow = {
  key: string;
  label: string;
  detail: string;
  /** Starting price in SAR. Leave undefined to show "Get a quote". */
  fromSar?: number;
  href: string;
  /** Optional picture shown beside the row (vehicles). */
  image?: string;
};

/** One row per vehicle in the fleet. Add `fromSar` per vehicle slug here. */
const VEHICLE_FROM_SAR: Record<string, number | undefined> = {
  "toyota-camry": 100,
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

/** Starting price per kind of trip. */
export const tripPrices: PriceRow[] = [
  { key: "airport", label: "Airport transfers", detail: "Pickup or drop-off at Jeddah, Madinah, Riyadh, AlUla or Taif airport.", fromSar: 200, href: "/services/airport-transfer/" },
  { key: "makkah-madinah", label: "Makkah ↔ Madinah transfer", detail: "A direct private intercity transfer, about 4–5 hours by road.", fromSar: 380, href: "/services/makkah-madinah-transfer/" },
  { key: "ziyarat", label: "Ziyarat day trip", detail: "A private guided tour of the holy sites in Makkah or Madinah.", fromSar: 175, href: "/services/ziyarat-tours/" },
  { key: "miqat", label: "Miqat transfer", detail: "A stop at your Miqat so you can enter Ihram, then on to Makkah.", fromSar: undefined, href: "/services/miqat-transfer/" },
  { key: "riyadh-jeddah", label: "Riyadh to Jeddah", detail: "A private road transfer between the capital and Jeddah.", fromSar: 1099, href: "/routes/riyadh-to-jeddah/" },
  { key: "riyadh-madinah", label: "Riyadh to Madinah", detail: "A private road transfer from Riyadh to Madinah.", fromSar: 999, href: "/routes/" },
  { key: "intercity", label: "Other intercity routes", detail: "Taif, AlUla and other cities across Saudi Arabia.", fromSar: undefined, href: "/routes/" },
  { key: "gcc", label: "Cross-border trips", detail: "UAE, Qatar, Bahrain and Kuwait by road, arranged on request.", fromSar: undefined, href: "/routes/" },
];

export function formatFrom(sar?: number): string | null {
  return typeof sar === "number" && sar > 0 ? `From SAR ${sar.toLocaleString("en-US")}` : null;
}

export function formatFromAr(sar?: number): string | null {
  return typeof sar === "number" && sar > 0 ? `ابتداءً من ${sar.toLocaleString("en-US")} ر.س` : null;
}

/** Starting price (SAR) for a vehicle, by its English name as used on the fleet page. */
export function vehicleFromSar(name: string): number | undefined {
  return vehiclePrices.find((v) => v.label === name)?.fromSar;
}
