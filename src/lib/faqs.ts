// Sitewide FAQ. Answers only restate things the site already says; anything
// that depends on a policy you haven't published is phrased as "agreed when
// you book" instead of inventing terms.

export type FaqGroup = { title: string; items: { q: string; a: string }[] };

export const faqGroups: FaqGroup[] = [
  {
    title: "Booking & quotes",
    items: [
      { q: "How do I book a taxi?", a: "Message us on WhatsApp at +966 59 894 7503 or use the online booking form. Share your pickup, destination, date, passenger count and preferred vehicle. Contact us for booking confirmation. No credit card is needed to request a quote." },
      { q: "Are your prices fixed?", a: "Yes. We agree the fare with you on WhatsApp before you confirm, so there are no meters and no surprises. The final price depends on the route, vehicle and group size." },
      { q: "How far in advance should I book?", a: "As early as you can, especially for Ramadan, Hajj season, school holidays and cross-border trips. We also handle short-notice requests when a vehicle is available." },
      { q: "Can I book a return or multi-stop trip?", a: "Yes. Tell us all the legs of your journey when you ask for a quote and we'll price them together." },
    ],
  },
  {
    title: "Airport pickups",
    items: [
      { q: "How do I meet my driver at the airport?", a: "We confirm the pickup point with you on WhatsApp when you book. Send us your flight number and tell us as soon as you can if your arrival time changes." },
      { q: "Do I need to send my flight number?", a: "Yes. Share your flight number when you book and tell us if your arrival time changes. We do not guarantee flight monitoring." },
      { q: "Which airports do you serve?", a: "Jeddah (KAIA), Madinah (MED), Riyadh (RUH), Dammam (DMM), AlUla and Taif have dedicated pages, and we can arrange pickups from other airports such as Abha and Tabuk on request." },
    ],
  },
  {
    title: "Umrah services",
    items: [
      { q: "Do you offer Ziyarat tours?", a: "Yes. We provide private Ziyarat tours to the major holy sites in Makkah and Madinah." },
      { q: "Can we stop at the Miqat to enter Ihram?", a: "Yes. We provide a Miqat stop at Dhul Hulaifah (Abyar Ali) on the Madinah to Makkah route. Tell us when you book that you want it, and ask us whether there is a charge. We do not offer a Miqat stop on the Jeddah Airport to Makkah transfer. For other routes, ask us before you book." },
      { q: "Do you provide Makkah to Madinah transfers?", a: "Yes. It is roughly 450 km and four to five hours by road. WhatsApp us for a fixed quote." },
    ],
  },
  {
    title: "Vehicles",
    items: [
      { q: "Which vehicles do you have?", a: "Toyota Camry (4 seats, 2 bags), Ford Taurus 2026 (4 seats, 2 bags), Hyundai Staria (7 seats, 8 bags), GMC Yukon (7 seats, 4 bags), Toyota Hiace (11 seats, 12 bags) and Toyota Coaster (18 seats, 20 bags), all air-conditioned." },
      { q: "Can I choose my vehicle?", a: "Yes. Tell us your group size and luggage and we'll confirm availability, or ask us to recommend the best fit." },
      { q: "What if my group is larger than 18?", a: "We can arrange more than one vehicle. See our group packages." },
    ],
  },
  {
    title: "Coverage, payment & changes",
    items: [
      { q: "Which cities do you cover?", a: "Our focus is Umrah transport in Makkah, Madinah and Jeddah, and we also provide private taxi service across Saudi Arabia, including Riyadh, Abha, Tabuk, AlUla and Taif. In Dammam we offer airport transfers and trips to Riyadh, Makkah and Madinah." },
      { q: "Do you do cross-border trips?", a: "Cross-border trips, for example to the UAE or Qatar, are arranged on request. Entry rules depend on your nationality, so check them before you travel." },
      { q: "How does payment work?", a: "Payment terms are agreed with you when your booking is confirmed on WhatsApp." },
      { q: "Can I change or cancel a booking?", a: "Contact us as early as possible. Change and cancellation terms are confirmed with your booking; see our terms for details." },
    ],
  },
];

export const allFaqs = faqGroups.flatMap((g) => g.items);
