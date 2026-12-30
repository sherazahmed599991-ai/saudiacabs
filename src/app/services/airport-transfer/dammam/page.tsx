import type { Metadata } from "next";
import LandingPage from "@/components/LandingPage";
import type { Landing } from "@/lib/landing";
import { buildMetadata } from "@/lib/seo";

const page: Landing = {
  path: "/services/airport-transfer/dammam/",
  crumb: "Dammam Airport",
  title: "Dammam Airport Taxi | DMM Pickup & Drop-off",
  description:
    "Private pickup and drop-off at King Fahd International Airport (DMM), Dammam, and direct cars to Riyadh, Makkah and Madinah. Request your fare on WhatsApp.",
  h1: "Dammam Airport Taxi (DMM)",
  intro:
    "Pre-booked private cars from King Fahd International Airport to your address in Dammam or straight on to Riyadh, Makkah or Madinah, and drop-off at the airport when you fly out.",
  trip: "Dammam Airport (DMM) taxi\nFlight number: \nDestination: ",
  city: { name: "Dammam", serviceType: "Airport taxi" },
  sections: [
    {
      heading: "Arriving at King Fahd International Airport",
      paragraphs: [
        "King Fahd International Airport (DMM) lies outside the city, north-west of Dammam. We pick you up at the airport and drive you directly to the address you give us.",
        "Send your flight number, airline and arrival time when you ask for the fare. We confirm the meeting point with you on WhatsApp, and you tell us there if the flight is late.",
      ],
    },
    {
      heading: "Flying out of Dammam",
      paragraphs: [
        "Give us the departure time and your pickup address. We agree a pickup time that allows for the drive, traffic and the check-in time your airline asks for. International flights need more margin than domestic ones.",
      ],
    },
    {
      heading: "From the airport to another city",
      bullets: [
        "[Dammam to Riyadh](/routes/dammam-to-riyadh/): a direct car to your address in the capital.",
        "[Dammam to Madinah](/routes/dammam-to-madinah/): a long-distance trip to your hotel in Madinah.",
        "[Dammam to Makkah](/routes/dammam-to-makkah/): a long-distance trip to your hotel in Makkah.",
      ],
    },
  ],
  vehicleAdvice: "Count your suitcases before choosing. Two people with four large bags need more than a sedan, even though there are enough seats.",
  links: [
    { label: "All airport transfers in Saudi Arabia", href: "/services/airport-transfer/" },
    { label: "Riyadh Airport taxi", href: "/services/airport-transfer/riyadh/" },
    { label: "Taxi from Dammam: all trips", href: "/locations/dammam/" },
    { label: "Dammam to Riyadh taxi", href: "/routes/dammam-to-riyadh/" },
    { label: "Riyadh to Dammam taxi", href: "/routes/riyadh-to-dammam/" },
  ],
  faqs: [
    { q: "Do you pick up and drop off at Dammam Airport?", a: "Yes, both, as pre-booked private transfers. Send your flight details on WhatsApp before you travel so a car can be confirmed." },
    { q: "How much is a taxi from Dammam Airport?", a: "It is Fare on Request. Tell us the drop-off address, passengers and bags and we send the fare for you to agree first." },
    { q: "Where will the driver meet me at DMM?", a: "We confirm the exact pickup point with you on WhatsApp when you book, so keep the app available when you land." },
    { q: "What if my flight to Dammam is delayed?", a: "Message us as soon as you know the new time. Waiting arrangements are agreed with your booking, and we do not guarantee flight monitoring." },
    { q: "Do you offer local rides inside Dammam?", a: "No. In Dammam we offer airport pickup and drop-off and our listed intercity routes, not local trips within the city." },
    { q: "Can a group with a lot of luggage be collected together?", a: "Ask us with your numbers. A Toyota Hiace takes 11 passengers and about 12 bags, and a Toyota Coaster 18 passengers and about 20 bags, subject to availability." },
  ],
  cta: "Book Your Dammam Airport Taxi",
};

export const metadata: Metadata = buildMetadata({
  title: page.title,
  description: page.description,
  path: page.path,
  keywords: ["dammam airport taxi", "king fahd airport taxi", "dmm airport transfer"],
});

export default function DammamAirportPage() {
  return <LandingPage page={page} lang="en" />;
}
