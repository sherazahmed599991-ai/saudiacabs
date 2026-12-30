// Riyadh and Dammam services are "Fare on Request": the site shows no figure for
// them, and every button opens WhatsApp with the trip already filled in.
// Do not add estimated or starting prices for these routes.

export const FARE_ON_REQUEST_ROUTES: readonly string[] = [
  "riyadh-to-makkah",
  "riyadh-to-madinah",
  "riyadh-to-jeddah",
  "riyadh-to-dammam",
  "dammam-to-riyadh",
  "dammam-to-makkah",
  "dammam-to-madinah",
];

export const FARE_ON_REQUEST_CITIES: readonly string[] = ["riyadh", "dammam"];

export const FARE_TXT = {
  en: { price: "Fare on Request", button: "Request Your Fare on WhatsApp", note: "Send your date, passengers and bags on WhatsApp and we reply with the fare for your trip. You agree it before you book." },
  ar: { price: "السعر عند الطلب", button: "اطلب السعر عبر واتساب", note: "أرسل التاريخ وعدد الركاب والحقائب عبر واتساب، وسنرد عليك بسعر رحلتك لتوافق عليه قبل الحجز." },
} as const;

/** WhatsApp text with the trip filled in and blanks for the customer to complete. */
export function fareMessage(lang: "en" | "ar", trip: string): string {
  return lang === "ar"
    ? `السلام عليكم، أرغب في معرفة سعر: ${trip}\nتاريخ السفر: \nعدد الركاب: \nعدد الحقائب: \nموقع الانطلاق: `
    : `Salam, I would like the fare for: ${trip}\nTravel date: \nPassengers: \nBags: \nPickup address: `;
}
