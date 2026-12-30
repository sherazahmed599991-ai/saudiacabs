// Longer text and search titles for city pages that need more than the short
// facts in locations.ts. Each city has its own text; do not copy one to another.

import type { RouteSection } from "@/lib/route-content";

type LocationContent = { h1: string; title: string; description: string; sections: RouteSection[] };

export const locationContent: Record<string, LocationContent> = {
  riyadh: {
    h1: "Riyadh Taxi — Private Car with Driver",
    title: "Riyadh Taxi | Private Car with Driver",
    description:
      "Private taxi in Riyadh with a driver: city rides, King Khalid Airport (RUH) pickups and trips to Makkah, Madinah, Jeddah and Dammam. Fare on request, 24/7.",
    sections: [
      {
        heading: "Getting around Riyadh by private taxi",
        paragraphs: [
          "Riyadh is spread over a very wide area, and a trip between two districts can take far longer at rush hour than the map suggests. A pre-booked car is useful when you have a fixed appointment, luggage, or several people who need to arrive together.",
          "Tell us the exact district or landmark, for example the King Abdullah Financial District, Olaya, the Diplomatic Quarter or Diriyah. For a short solo trip, the metro or a ride app may be all you need.",
        ],
      },
      {
        heading: "Leaving Riyadh by road",
        bullets: [
          "[Riyadh to Makkah](/routes/riyadh-to-makkah/): a long drive, direct to your hotel.",
          "[Riyadh to Madinah](/routes/riyadh-to-madinah/): north-west through the Qassim region.",
          "[Riyadh to Jeddah](/routes/riyadh-to-jeddah/): across the country to the Red Sea.",
          "[Riyadh to Dammam](/routes/riyadh-to-dammam/): east to the Gulf coast, the shortest of the four.",
        ],
      },
      {
        heading: "Asking for a Riyadh fare",
        paragraphs: [
          "Send the pickup district, the destination, the time and the number of passengers. If you need the car to wait, or have more than one stop, say so in the first message so the fare covers it. Arriving by air? Use the [Riyadh Airport taxi](/services/airport-transfer/riyadh/) page.",
        ],
      },
    ],
  },
  dammam: {
    h1: "Dammam Taxi — Airport & Intercity Transfers",
    title: "Dammam Taxi | Airport & Intercity Transfers",
    description:
      "Dammam Airport (DMM) pickup and drop-off, and private cars from Dammam to Riyadh, Makkah and Madinah. Request your fare on WhatsApp.",
    sections: [
      {
        heading: "Choose your Dammam transfer",
        bullets: [
          "[Dammam Airport taxi](/services/airport-transfer/dammam/): pickup when you land and drop-off when you fly.",
          "[Dammam to Riyadh](/routes/dammam-to-riyadh/): a direct car to the capital.",
          "[Dammam to Makkah](/routes/dammam-to-makkah/): a long-distance trip across the Kingdom.",
          "[Dammam to Madinah](/routes/dammam-to-madinah/): a long-distance trip to the Prophet's city.",
          "Coming the other way? See [Riyadh to Dammam](/routes/riyadh-to-dammam/).",
        ],
      },
      {
        heading: "How to request your fare from Dammam",
        bullets: [
          "Say which transfer you need: the airport, Riyadh, Makkah or Madinah.",
          "Send your pickup point and travel date, with the flight number for airport transfers.",
          "Add the number of passengers and bags, so the right vehicle can be checked for your date.",
          "Mention any stops you would like, and we confirm on WhatsApp what can be arranged.",
        ],
      },
    ],
  },
};
