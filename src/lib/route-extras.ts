// Page-specific additions for individual route pages (vehicle cards, a border
// section, a booking panel). A route that has no entry here renders exactly as
// before, so adding one page never changes another.
//
// Facts used here:
//  - Distance and time: the same approximate road figures as routes.ts
//    (about 900-1,000 km, about 9-11 hours of driving, border time extra).
//  - Vehicle seats and luggage: src/lib/fleet.ts (Camry 4 / 2, Staria 7 / 8,
//    Yukon 7 / 4, Hiace 11 / 12).
//  - Border: Al Ghuwaifat (UAE) and Al Batha (Saudi Arabia) are the one land
//    crossing between the two countries. No border or insurance fee is quoted,
//    because none could be confirmed from an official source.
//  - No price is written here. Fares come from the pricing page only.

import type { RouteSection } from "@/lib/route-content";

export type RouteExtras = {
  /** Fleet slugs shown as vehicle cards, in this order. */
  vehicles: string[];
  vehicleIntro: string;
  vehicleBlurbs: Record<string, string>;
  border: RouteSection;
  /** One-line reminder under the hero buttons and in the booking panel. */
  crossBorderNote: string;
  enquiryMsg: string;
  bookingHeading: string;
  bookingText: string;
};

export const routeExtras: Record<string, RouteExtras> = {
  "abu-dhabi-to-riyadh": {
    vehicles: ["toyota-camry", "hyundai-staria", "gmc-yukon", "toyota-hiace"],
    vehicleIntro:
      "A road trip of this length is easier in a vehicle that fits your group and luggage. Pick a vehicle below, then tell us your passengers and bags when you ask for a quote.",
    vehicleBlurbs: {
      "toyota-camry": "A comfortable sedan for one to three travellers with light luggage on the long road.",
      "hyundai-staria": "A spacious seven-seater with room for eight bags, a good fit for families on a full day of driving.",
      "gmc-yukon": "A full-size SUV for up to seven passengers who want a high-comfort ride over many hours, with room for about four bags.",
      "toyota-hiace": "Seats up to eleven with space for about twelve bags, suited to extended families and larger groups.",
    },
    border: {
      heading: "Abu Dhabi to Riyadh via Ghuwaifat–Al Batha Border",
      paragraphs: [
        "The road route leaves Abu Dhabi heading west along the coastal highway (E11) towards Ruwais and Al Ghuwaifat, the UAE border post. After the UAE formalities you cross into Saudi Arabia at Al Batha and continue across the Eastern Province towards Riyadh. Al Ghuwaifat and Al Batha are the one land crossing between the UAE and Saudi Arabia, so the route itself does not change. What changes is the time you spend at the border.",
        "Here is what usually happens at the crossing. Exact steps and documents can differ for each traveller, so treat this as a guide and not as legal advice.",
      ],
      bullets: [
        "**UAE exit.** You complete exit checks at Al Ghuwaifat first. Have every passenger's passport ready, and UAE residents should also carry their residence details.",
        "**Saudi entry at Al Batha.** Immigration and customs checks follow on the Saudi side. Each passenger needs the visa or entry permission that Saudi Arabia requires for their nationality and residency status.",
        "**Passports and visas.** Requirements are not identical for every nationality, and they change. We cannot guarantee visa approval or border clearance, which are decided by the authorities.",
        "**Vehicle registration.** The vehicle's registration and the driver's documents are checked at the border. What is required depends on where the vehicle is registered and who owns it, so tell us your plan when you ask for a quote.",
        "**Insurance.** Saudi Arabia requires valid third-party vehicle insurance for vehicles entering from abroad, and the UAE requires valid insurance for foreign vehicles entering by land through Al Ghuwaifat. Cover is usually arranged before the trip or at the crossing; confirm the current rules.",
        "**Waiting time.** Border time is additional to the driving time and varies. It is usually longest on public holidays, during school breaks and at weekends, and can range from under an hour to several hours.",
      ],
    },
    crossBorderNote: "Cross-border transfers are arranged on request.",
    enquiryMsg: "Salam, I have a question about the Abu Dhabi to Riyadh transfer.",
    bookingHeading: "Ready to book Abu Dhabi to Riyadh?",
    bookingText:
      "Cross-border transfers are arranged on request. We do not publish a fixed fare for this route, so contact us for the latest quotation and we agree the fare with you before you confirm.",
  },
};
