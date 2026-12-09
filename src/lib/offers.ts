// Route offer shown on the homepage and on the matching route pages.
//
// HOW TO EDIT: change a price below, or set OFFER_ON to false to remove every
// banner at once. The offer has no end date; it stays until switched off.

export const OFFER_ON = true;

export const OFFER_VEHICLES = [
  { name: "Toyota Camry", nameAr: "تويوتا كامري", sar: 375, seats: 4 },
  { name: "Hyundai Staria", nameAr: "هيونداي ستاريا", sar: 450, seats: 7 },
];

export type RouteOffer = { slug: string; from: string; to: string; fromAr: string; toAr: string };

/** The four directions shown on the homepage. */
export const ROUTE_OFFERS: RouteOffer[] = [
  { slug: "makkah-to-madinah", from: "Makkah", to: "Madinah", fromAr: "مكة المكرمة", toAr: "المدينة المنورة" },
  { slug: "madinah-to-makkah", from: "Madinah", to: "Makkah", fromAr: "المدينة المنورة", toAr: "مكة المكرمة" },
  { slug: "jeddah-to-madinah", from: "Jeddah or Jeddah Airport", to: "Madinah", fromAr: "جدة أو مطار جدة", toAr: "المدينة المنورة" },
  { slug: "madinah-to-jeddah", from: "Madinah", to: "Jeddah or Jeddah Airport", fromAr: "المدينة المنورة", toAr: "جدة أو مطار جدة" },
];

/** Offer for a route page, if that page has one. */
export function offerFor(slug: string): RouteOffer | undefined {
  if (!OFFER_ON) return undefined;
  // The airport page is the same offer as "Jeddah or Jeddah Airport to Madinah".
  const key = slug === "jeddah-airport-to-madinah" ? "jeddah-to-madinah" : slug;
  return ROUTE_OFFERS.find((o) => o.slug === key);
}

export const offerFromSar = Math.min(...OFFER_VEHICLES.map((v) => v.sar));
