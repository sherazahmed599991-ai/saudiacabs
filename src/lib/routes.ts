// Route data drives /routes/, /routes/[slug]/, the header menu, the homepage
// route cards and the sitemap. Distances and times are approximate road
// figures and are labelled as such on the pages. Only prices Saudia Cabs has
// already published are shown; everything else is "get a quote".

export type RouteGroup = "Umrah" | "Intercity" | "Long-distance" | "GCC";

export type Route = {
  slug: string;
  from: string;
  to: string;
  group: RouteGroup;
  /** Leave distance and duration empty ("") until the owner has confirmed them; pages then hide them. */
  distance: string;
  duration: string;
  /** Only set where a price is already published on the site. */
  fromPrice?: string;
  summary: string;
  tips: string[];
  vehicleAdvice: string;
  faqs: { q: string; a: string }[];
  locationSlugs: string[];
  /** Existing in-depth article or service page, if any. */
  related?: { label: string; href: string }[];
};

export const routes: Route[] = [
  {
    slug: "jeddah-airport-to-makkah",
    from: "Jeddah Airport (KAIA)",
    to: "Makkah",
    group: "Umrah",
    distance: "≈ 80–95 km",
    duration: "≈ 60–90 min",
    summary:
      "The most common Umrah arrival transfer: a private car from King Abdulaziz International Airport straight to your hotel in Makkah (Mecca), with no shared shuttle stops.",
    tips: [
      "Allow extra time at immigration and baggage claim, especially in Ramadan and the Hajj season.",
      "Send your flight number when you book, and message us as soon as you can if your arrival time changes.",
      "This is a direct transfer from the airport to your Makkah hotel. A Miqat stop is not available on this route.",
    ],
    vehicleAdvice: "A sedan suits 1–3 passengers. Families choose a Staria or Yukon, and larger groups a Hiace or Coaster.",
    faqs: [
      { q: "How long is the drive from Jeddah Airport to Makkah?", a: "Normally about 60 to 90 minutes, depending on traffic and where your hotel is relative to the Haram. It can take longer in Ramadan or Hajj season." },
      { q: "Can I book a return transfer from Makkah to the airport?", a: "Yes. Tell us your departure flight time and we'll schedule the pickup so you reach the airport with time to spare." },
    ],
    locationSlugs: ["jeddah", "makkah"],
    related: [
      { label: "Jeddah Airport to Makkah guide", href: "/blog/jeddah-airport-to-makkah-transfer-guide/" },
      { label: "Jeddah Airport pickups: arrivals, vehicles and FAQs", href: "/services/airport-transfer/jeddah/" },
      { label: "Starting from a Jeddah hotel or home? Jeddah to Makkah taxi", href: "/routes/jeddah-to-makkah/" },
      { label: "Makkah Ziyarat taxi", href: "/services/ziyarat-tours/makkah/" },
      { label: "Makkah to Madinah private transfer", href: "/routes/makkah-to-madinah/" },
      { label: "Return transfer from Makkah to Jeddah Airport", href: "/routes/makkah-to-jeddah-airport/" },
      { label: "Umrah step-by-step guide for first-timers", href: "/blog/umrah-step-by-step-guide/" },
    ],
  },
  {
    slug: "jeddah-airport-to-madinah",
    from: "Jeddah Airport (KAIA)",
    to: "Madinah",
    group: "Umrah",
    distance: "≈ 400–430 km",
    duration: "≈ 4–5 hours",
    summary:
      "A direct private transfer from Jeddah Airport to your hotel in Madinah (Medina), for pilgrims who visit the Prophet's Mosque first or who arrive by Jeddah and continue north.",
    tips: [
      "Plan for a full half-day, including a prayer or rest stop on the way.",
      "If you arrive late at night, tell us so the driver is rested and ready.",
      "Travelling with elderly passengers? Mention it so we can plan comfortable stops.",
    ],
    vehicleAdvice: "For a journey of this length choose space over price: a Yukon or Staria for families, a Hiace or Coaster for groups.",
    faqs: [
      { q: "How far is Madinah from Jeddah Airport?", a: "Roughly 400 to 430 km by road, which takes about four to five hours depending on traffic and stops." },
      { q: "Can we stop for prayers on the way?", a: "Yes. Tell your driver and they will stop at a suitable place along the route." },
    ],
    locationSlugs: ["jeddah", "madinah"],
    related: [
      { label: "Madinah Airport pickups: arrivals, vehicles and FAQs", href: "/services/airport-transfer/madinah/" },
      { label: "Jeddah Airport pickups: arrivals, vehicles and FAQs", href: "/services/airport-transfer/jeddah/" },
      { label: "Starting from a Jeddah hotel? Jeddah to Madinah taxi", href: "/routes/jeddah-to-madinah/" },
      { label: "Madinah Ziyarat taxi", href: "/services/ziyarat-tours/madinah/" },
      { label: "Madinah to Makkah taxi", href: "/routes/madinah-to-makkah/" },
      { label: "Madinah to Jeddah Airport return", href: "/routes/madinah-to-jeddah/" },
      { label: "Public transport in Makkah compared with a private taxi", href: "/blog/public-transport-in-makkah/" },
    ],
  },
  {
    slug: "makkah-to-madinah",
    from: "Makkah",
    to: "Madinah",
    group: "Umrah",
    distance: "≈ 450 km",
    duration: "≈ 4–5 hours",
    summary:
      "The classic Umrah intercity journey: a private, air-conditioned Makkah Madina taxi between Mecca and Medina, door to door between your hotels.",
    tips: [
      "Leave after Fajr if you can: the early hours are cooler, and you arrive in Madinah by late morning.",
      "Keep valuables and documents in your hand luggage, not the boot.",
      "Book the return in the opposite direction at the same time if you plan to come back.",
    ],
    vehicleAdvice: "A Toyota Camry seats up to 4 passengers but has room for about 2 bags. Families and groups should choose a larger vehicle so everyone has room: a Staria (7 passengers, about 8 bags), a Hiace (11) or a Coaster (18).",
    faqs: [
      { q: "How much does a private taxi from Makkah to Madinah cost?", a: "The price depends on the vehicle and group size, so WhatsApp us for a fixed quote." },
      { q: "Is the road journey safe and comfortable?", a: "It is a well-used highway. We recommend an early start and a comfortable vehicle sized for your group and luggage." },
      { q: "Is the Makkah Madina taxi the same as the Mecca to Medina taxi?", a: "Yes. Makkah and Mecca, and Madinah, Madina and Medina, are different spellings of the same cities. Whichever you search for, this is the same private transfer between the two holy cities." },
      { q: "Do you stop for prayers, meals and fuel?", a: "Yes. A prayer, fuel and meal break is normal on a four to five hour drive. Tell your driver if you need more frequent stops for children or elderly travellers." },
      { q: "Can I carry Zamzam and gifts?", a: "Yes, but tell us how many bottles and bags when you book so we choose a vehicle with enough room. A Staria takes about 8 bags and a Hiace about 12." },
      { q: "Which vehicle is best for a family of five or six?", a: "A Hyundai Staria seats 7 passengers with about 8 bags, so it suits most families. A Toyota Camry seats 4 and is best for two or three travellers with light luggage." },
      { q: "Can I book the return from Madinah to Makkah as well?", a: "Yes. A Miqat stop at Dhul Hulaifah (Abyar Ali) is available on the Madinah to Makkah route. Book both directions together if you already know your dates." },
    ],
    locationSlugs: ["makkah", "madinah"],
    related: [
      { label: "Makkah to Madinah transfer service", href: "/services/makkah-madinah-transfer/" },
      { label: "Madinah to Makkah taxi", href: "/routes/madinah-to-makkah/" },
      { label: "Madinah Ziyarat taxi", href: "/services/ziyarat-tours/madinah/" },
      { label: "Private taxi vs shared transport for Umrah pilgrims", href: "/blog/private-taxi-vs-shared-transport-umrah/" },
      { label: "Makkah to Madinah by road guide", href: "/blog/makkah-to-madinah-by-road-guide/" },
      { label: "Jeddah Airport transfers", href: "/services/airport-transfer/jeddah/" },
      { label: "Jeddah Airport to Makkah taxi", href: "/routes/jeddah-airport-to-makkah/" },
      { label: "Best time to travel between Makkah and Madinah", href: "/blog/best-time-to-travel-makkah-madinah/" },
    ],
  },
  {
    slug: "madinah-to-makkah",
    from: "Madinah",
    to: "Makkah",
    group: "Umrah",
    distance: "≈ 450 km",
    duration: "≈ 4–5 hours",
    summary:
      "Heading from Madinah (Medina) to Makkah (Mecca) for Umrah? A private Madina Makkah taxi from your hotel or Madinah Airport to your Makkah hotel, with a Miqat stop available at Dhul Hulaifah (Abyar Ali).",
    tips: [
      "A Miqat stop at Dhul Hulaifah (Abyar Ali) is available on this route. Tell us when you book if you want it, and ask whether there is a charge.",
      "Allow time in your schedule for prayer, fuel and meal breaks.",
    ],
    vehicleAdvice: "Pick a vehicle with enough room for Ihram clothing and luggage: a Staria or Yukon for families, a Hiace or Coaster for groups.",
    faqs: [
      { q: "Can the driver stop at the Miqat?", a: "Yes. We provide a Miqat stop at Dhul Hulaifah (Abyar Ali) on the Madinah to Makkah route. Tell us when you book that you want it, and ask us whether there is a charge." },
      { q: "How long does the trip take?", a: "About four to five hours on the road, plus the time for any stops." },
      { q: "Do I have to enter Ihram at the Miqat?", a: "Pilgrims who intend to perform Umrah enter Ihram at or before the Miqat. We cannot give religious rulings, so ask your scholar or group leader." },
      { q: "How long should we allow at Dhul Hulaifah?", a: "Allow 30 to 60 minutes, and longer in Ramadan and other busy seasons when the mosque and its facilities are crowded." },
      { q: "Is a Madina Makkah taxi the same as a Medina to Mecca taxi?", a: "Yes. Madinah, Madina and Medina, and Makkah and Mecca, are different spellings of the same cities, and this is the same private transfer." },
      { q: "Can you collect us from Madinah Airport (MED) and go straight to Makkah?", a: "Yes. Send your flight number and we will arrange the pickup at the airport and take you to your Makkah hotel. A Miqat stop at Dhul Hulaifah (Abyar Ali) is available on the way if you want it." },
      { q: "What should I keep with me during the drive?", a: "Your passports, Umrah permit details, Ihram clothing and any medicines. Keep them in the cabin rather than the boot, because there are security checkpoints on the approach to Makkah." },
    ],
    locationSlugs: ["madinah", "makkah"],
    related: [
      { label: "Miqat stop enquiries", href: "/services/miqat-transfer/" },
      { label: "Dhul Hulaifah Miqat guide", href: "/blog/dhul-hulaifah-miqat-guide/" },
      { label: "Makkah to Madinah taxi", href: "/routes/makkah-to-madinah/" },
      { label: "Madinah Airport taxi", href: "/services/airport-transfer/madinah/" },
      { label: "Makkah Ziyarat taxi", href: "/services/ziyarat-tours/makkah/" },
      { label: "Jeddah Airport transfers", href: "/services/airport-transfer/jeddah/" },
      { label: "Makkah to Jeddah Airport taxi", href: "/routes/makkah-to-jeddah-airport/" },
      { label: "Quba Mosque visit guide", href: "/blog/quba-mosque-visit-guide/" },
      { label: "Jabal Uhud visit guide", href: "/blog/jabal-uhud-visit-guide/" },
    ],
  },
  {
    slug: "jeddah-to-madinah",
    from: "Jeddah",
    to: "Madinah",
    group: "Umrah",
    distance: "≈ 400–430 km",
    duration: "≈ 4–5 hours",
    summary:
      "A private taxi from anywhere in Jeddah, including your hotel, home or King Abdulaziz Airport, straight to your hotel in Madinah (Medina).",
    tips: [
      "Tell us your exact pickup point: hotel, home address or airport terminal.",
      "Arriving by air? Send your flight number and tell us if your arrival time changes.",
      "Plan for a prayer or rest stop on the way.",
    ],
    vehicleAdvice: "A Camry suits small groups with light luggage. Families and travellers with more bags should choose the Staria.",
    faqs: [
      { q: "Can you pick us up from a hotel in Jeddah?", a: "Yes. We collect from hotels, homes and Jeddah Airport." },
      { q: "How long is the drive from Jeddah to Madinah?", a: "About four to five hours, depending on traffic and stops." },
      { q: "Is Jeddah to Madinah the same as Jeddah to Medina?", a: "Yes. Madinah, Madina and Medina are different spellings of the same city, and this is the same private transfer." },
      { q: "Can I travel from Jeddah to Madinah with a lot of luggage?", a: "Yes. A Toyota Camry takes about 2 bags, a Hyundai Staria about 8 and a Hiace about 12. Tell us your numbers when you book." },
    ],
    locationSlugs: ["jeddah", "madinah"],
    related: [
      { label: "Jeddah Airport to Madinah", href: "/routes/jeddah-airport-to-madinah/" },
      { label: "Madinah to Jeddah taxi", href: "/routes/madinah-to-jeddah/" },
      { label: "Makkah to Madinah taxi", href: "/routes/makkah-to-madinah/" },
      { label: "Madinah Ziyarat taxi", href: "/services/ziyarat-tours/madinah/" },
      { label: "Makkah to Madinah by road guide", href: "/blog/makkah-to-madinah-by-road-guide/" },
      { label: "Private taxi vs shared transport for Umrah pilgrims", href: "/blog/private-taxi-vs-shared-transport-umrah/" },
    ],
  },
  {
    slug: "madinah-to-jeddah",
    from: "Madinah",
    to: "Jeddah",
    group: "Umrah",
    distance: "≈ 400–430 km",
    duration: "≈ 4–5 hours",
    summary:
      "A private taxi from your Madinah (Medina) hotel to anywhere in Jeddah, including King Abdulaziz Airport for your flight home.",
    tips: [
      "Flying out? Tell us your flight time so we can set a safe pickup time.",
      "Allow extra time for traffic and a prayer stop before an international flight.",
      "Tell us how many bags you have, especially if you are carrying Zamzam.",
    ],
    vehicleAdvice: "A Camry suits small groups with light luggage. Families and travellers with more bags should choose the Staria.",
    faqs: [
      { q: "Can you drop us at Jeddah Airport?", a: "Yes. We drop off at Jeddah Airport or at any address in Jeddah." },
      { q: "How early should we leave Madinah for a flight?", a: "The drive takes about four to five hours. Tell us your flight time and we will suggest a pickup time with a margin." },
    ],
    locationSlugs: ["madinah", "jeddah"],
  },
  {
    slug: "makkah-to-jeddah-airport",
    from: "Makkah",
    to: "Jeddah Airport (KAIA)",
    group: "Umrah",
    distance: "≈ 80–95 km",
    duration: "≈ 60–90 min",
    summary:
      "A departure transfer from your Makkah (Mecca) hotel, timed around your flight to King Abdulaziz International Airport.",
    tips: [
      "Plan to leave at least four hours before an international flight.",
      "Leave extra time during Ramadan, Hajj season and Friday afternoons.",
      "Send us your flight time and terminal when you book.",
    ],
    vehicleAdvice: "Choose a vehicle with room for return luggage, which is usually heavier because of Zamzam and gifts.",
    faqs: [
      { q: "How early should I leave Makkah for my flight?", a: "For international flights we suggest leaving about four hours before departure, and earlier in busy seasons." },
      { q: "Can you pick up from my hotel near the Haram?", a: "Yes. We pick up from your hotel or the nearest accessible point if vehicles can't reach the door." },
    ],
    locationSlugs: ["makkah", "jeddah"],
    related: [
      { label: "Jeddah Airport transfer service", href: "/services/airport-transfer/jeddah/" },
      { label: "Makkah to Madinah private transfer", href: "/routes/makkah-to-madinah/" },
      { label: "Makkah Ziyarat taxi", href: "/services/ziyarat-tours/makkah/" },
    ],
  },
  {
    slug: "makkah-to-taif",
    from: "Makkah",
    to: "Taif",
    group: "Intercity",
    distance: "≈ 85–95 km",
    duration: "≈ 1.5–2 hours",
    summary:
      "A scenic mountain road from Makkah up to Taif, popular for cooler weather, rose farms and a break from the summer heat.",
    tips: [
      "The route climbs through the Al Hada mountains, so expect some winding road.",
      "Taif is much cooler than Makkah, so bring a light layer.",
      "Ask about a return the same day if you only want to visit for the day.",
    ],
    vehicleAdvice: "Any of our vehicles works; families usually prefer a Staria or Yukon for comfort on the climb.",
    faqs: [
      { q: "Can I do Makkah to Taif and back in one day?", a: "Yes. A day trip works well. Tell us your timings and how long you want in Taif." },
      { q: "Is there an airport transfer to Taif?", a: "Yes, see our Taif Airport transfer page." },
    ],
    locationSlugs: ["makkah", "taif"],
    related: [{ label: "Taif Airport taxi", href: "/services/airport-transfer/taif/" }],
  },
  {
    slug: "jeddah-to-taif",
    from: "Jeddah",
    to: "Taif",
    group: "Intercity",
    distance: "≈ 160–170 km",
    duration: "≈ 2–2.5 hours",
    summary:
      "A private transfer from Jeddah up to Taif, for visitors who want mountain air, markets and rose-season trips.",
    tips: [
      "Combine it with a stop in Makkah if you are on Umrah.",
      "Check the weather in the mountains before you travel in winter.",
      "Tell us if you need child seats or extra luggage space.",
    ],
    vehicleAdvice: "A sedan for couples or small families; a Staria, Yukon or Hiace for larger parties.",
    faqs: [
      { q: "How far is Taif from Jeddah?", a: "Roughly 160 to 170 km by road, around two to two and a half hours." },
      { q: "Can you collect me from Jeddah Airport for Taif?", a: "Yes. Send your flight number and we'll plan the pickup." },
    ],
    locationSlugs: ["jeddah", "taif"],
    related: [{ label: "Taif Airport taxi", href: "/services/airport-transfer/taif/" }],
  },
  {
    slug: "jeddah-to-makkah",
    from: "Jeddah",
    to: "Makkah",
    group: "Umrah",
    distance: "≈ 75–95 km",
    duration: "≈ 1–1.5 hours",
    summary:
      "A private taxi from anywhere in Jeddah, including your hotel, home or King Abdulaziz Airport, to your hotel in Makkah (Mecca), for Umrah or a family visit.",
    tips: [
      "Send your hotel name and area in Makkah: roads near the Haram are often restricted, so we agree the drop-off point in advance.",
      "Landing at the airport? Send your flight number and tell us if your arrival time changes.",
      "Allow extra time on Fridays, in Ramadan and in the Hajj season, when the last stretch into Makkah is slowest.",
    ],
    vehicleAdvice: "A Toyota Camry seats up to 4 with room for about 2 bags. Families usually choose a Hyundai Staria (7 passengers, about 8 bags); groups choose a Hiace or Coaster.",
    faqs: [
      { q: "What is the difference between this page and Jeddah Airport to Makkah?", a: "This route covers pickups from any address in Jeddah, including the airport. The Jeddah Airport to Makkah page goes into arrivals and what to expect after landing." },
      { q: "How long is the drive from Jeddah to Makkah?", a: "About an hour in light traffic, and an hour and a half or more in busy periods. The last few kilometres into central Makkah are usually the slowest." },
      { q: "Can I be collected from a Jeddah hotel at night?", a: "Yes. Tell us the time and address when you book and we will confirm whether the pickup can be arranged." },
      { q: "How many bags fit in a Toyota Camry?", a: "About two bags. For more luggage, or for more than three passengers, a Hyundai Staria takes up to 7 passengers and about 8 bags." },
      { q: "Is Jeddah to Makkah the same as Jeddah to Mecca?", a: "Yes. Makkah and Mecca are two spellings of the same city, and this is the same private transfer." },
    ],
    locationSlugs: ["jeddah", "makkah"],
    related: [
      { label: "Landing at the airport? Jeddah Airport to Makkah taxi", href: "/routes/jeddah-airport-to-makkah/" },
      { label: "Makkah to Jeddah taxi", href: "/routes/makkah-to-jeddah/" },
      { label: "Jeddah to Madinah taxi", href: "/routes/jeddah-to-madinah/" },
      { label: "Makkah Ziyarat taxi", href: "/services/ziyarat-tours/makkah/" },
      { label: "Miqat stop enquiries", href: "/services/miqat-transfer/" },
      { label: "Jeddah Airport to Makkah guide", href: "/blog/jeddah-airport-to-makkah-transfer-guide/" },
    ],
  },
  {
    slug: "makkah-to-jeddah",
    from: "Makkah",
    to: "Jeddah",
    group: "Umrah",
    distance: "≈ 75–95 km",
    duration: "≈ 1–1.5 hours",
    summary:
      "A private taxi from your Makkah (Mecca) hotel to any address in Jeddah, for the end of your Umrah, a family visit or a day in the city.",
    tips: [
      "Tell us your hotel name and area. Vehicles often cannot reach the Haram doors, so we agree the nearest pickup point in advance.",
      "Leave extra time on Fridays, in Ramadan and in the Hajj season, when roads out of Makkah are busiest.",
      "Going to the airport instead? Use the Makkah to Jeddah Airport page, which is planned around your flight time.",
    ],
    vehicleAdvice: "Return luggage is usually heavier because of Zamzam, dates and gifts: a Hyundai Staria (7 passengers, about 8 bags) suits most families, and a Hiace (11 passengers, about 12 bags) suits groups.",
    faqs: [
      { q: "Is this the same as Makkah to Jeddah Airport?", a: "No. This page is for trips to hotels, homes and attractions in Jeddah. If you are catching a flight, use the Makkah to Jeddah Airport taxi, which is planned around your departure time." },
      { q: "How long is the drive from Makkah to Jeddah?", a: "About an hour in light traffic, longer on Fridays and in Ramadan or the Hajj season." },
      { q: "Can you collect us near the Haram?", a: "Yes, from your hotel or the nearest point vehicles can reach, which we agree with you before the trip." },
      { q: "Can we carry Zamzam and shopping?", a: "Yes. Tell us how many bags and bottles when you book so we choose a vehicle with enough room." },
      { q: "Is Makkah to Jeddah the same as Mecca to Jeddah?", a: "Yes. Makkah and Mecca are two spellings of the same city, and this is the same private transfer." },
    ],
    locationSlugs: ["makkah", "jeddah"],
    related: [
      { label: "Makkah to Jeddah Airport taxi", href: "/routes/makkah-to-jeddah-airport/" },
      { label: "Jeddah to Makkah taxi", href: "/routes/jeddah-to-makkah/" },
      { label: "Makkah Ziyarat taxi", href: "/services/ziyarat-tours/makkah/" },
      { label: "Taxi service in Jeddah", href: "/locations/jeddah/" },
    ],
  },
  {
    slug: "madinah-to-alula",
    from: "Madinah",
    to: "AlUla",
    group: "Long-distance",
    distance: "≈ 350–400 km",
    duration: "≈ 4–5 hours",
    summary:
      "A long-distance transfer north from Madinah to AlUla, for visitors combining the holy city with Hegra, Elephant Rock and the Old Town.",
    tips: [
      "Start early to arrive with daylight for sightseeing.",
      "AlUla attractions often need advance tickets; check opening times before you go.",
      "Stay overnight to see Hegra and the Old Town properly.",
    ],
    vehicleAdvice: "A comfortable SUV or van is best for a drive of this length.",
    faqs: [
      { q: "How long does Madinah to AlUla take?", a: "Roughly four to five hours on the road, depending on your starting point and stops." },
      { q: "Do you also cover AlUla Airport?", a: "Yes. See our AlUla Airport taxi page for arrivals and departures." },
    ],
    locationSlugs: ["madinah", "alula"],
    related: [{ label: "AlUla Airport taxi", href: "/services/airport-transfer/alula/" }],
  },
  {
    slug: "riyadh-to-makkah",
    from: "Riyadh",
    to: "Makkah",
    group: "Long-distance",
    distance: "",
    duration: "",
    summary:
      "A long private taxi ride from the capital to Makkah (Mecca), for travellers who prefer one overland journey to a connecting flight.",
    tips: [
      "Plan for a long drive with several rest stops.",
      "Choose a larger, comfortable vehicle for the legroom.",
      "Compare with a short domestic flight to Jeddah plus a transfer.",
    ],
    vehicleAdvice: "On a journey this long, comfort matters most: a Yukon or Staria for families, a Hiace or Coaster for groups.",
    faqs: [
      { q: "Is it better to fly?", a: "A domestic flight to Jeddah is faster, but a road transfer can suit groups and heavy luggage." },
      { q: "How much is a taxi from Riyadh to Makkah?", a: "It is Fare on Request. Send your travel date, passengers, bags and pickup address on WhatsApp and we give you the fare before you book." },
      { q: "Can you pick us up from Riyadh Airport and drive to Makkah?", a: "Yes. Send your flight number and arrival time, and tell us if the time changes." },
      { q: "Is a Miqat stop included?", a: "Do not assume it is included on this route. Ask us before you book and we confirm on WhatsApp what can be arranged." },
    ],
    locationSlugs: ["riyadh", "makkah"],
    related: [
      { label: "Riyadh to Makkah guide: road or flight", href: "/blog/riyadh-to-makkah-transfer-guide/" },
      { label: "Riyadh to Madinah taxi", href: "/routes/riyadh-to-madinah/" },
      { label: "Riyadh Airport taxi", href: "/services/airport-transfer/riyadh/" },
    ],
  },
  {
    slug: "riyadh-to-jeddah",
    from: "Riyadh",
    to: "Jeddah",
    group: "Long-distance",
    distance: "",
    duration: "",
    summary:
      "A cross-country private transfer between Riyadh and Jeddah for groups, families and business travellers who prefer the road.",
    tips: [
      "Plan the day around prayer and rest stops.",
      "Share your itinerary and luggage so we choose the right vehicle.",
      "Consider an overnight stop if you don't want one long day.",
    ],
    vehicleAdvice: "Pick comfort and luggage space over the lowest price.",
    faqs: [
      { q: "Can you quote a one-way trip?", a: "Yes. This route is Fare on Request: WhatsApp us your date, passengers and bags and we reply with the fare before you book." },
      { q: "Is there a train from Riyadh to Jeddah?", a: "Not at the time of writing. The Haramain railway links Makkah, Jeddah and Madinah only, so the choices are a flight, a coach or a private car." },
      { q: "Is a taxi cheaper than flying for a family?", a: "It can be for a group, because the fare covers the vehicle rather than each seat. Compare it with flight prices for everyone in your party and the cost of airport transfers at both ends." },
      { q: "Can we break the journey overnight?", a: "Yes. Tell us when you book and we will plan the route and the stop." },
      { q: "Can you collect us from Riyadh Airport?", a: "Yes. Send your flight number and we will plan the pickup. See our Riyadh Airport taxi page." },
    ],
    locationSlugs: ["riyadh", "jeddah"],
    related: [
      { label: "Jeddah to Riyadh taxi", href: "/routes/jeddah-to-riyadh/" },
      { label: "Riyadh to Makkah private taxi", href: "/routes/riyadh-to-makkah/" },
      { label: "Riyadh Airport taxi", href: "/services/airport-transfer/riyadh/" },
      { label: "Long-distance private taxi travel in Saudi Arabia", href: "/blog/long-distance-private-taxi-saudi-arabia/" },
    ],
  },
  {
    slug: "jeddah-to-riyadh",
    from: "Jeddah",
    to: "Riyadh",
    group: "Long-distance",
    distance: "",
    duration: "",
    summary:
      "A long-distance private taxi from Jeddah to Riyadh for families, groups and business travellers who want to travel door to door with their luggage.",
    tips: [
      "Start early so the longest hours of driving fall in daylight, or ask about an overnight departure.",
      "Landing at Jeddah Airport and going straight to Riyadh? Send your flight number and tell us if your arrival time changes.",
      "Tell us about extra luggage, child seats and the breaks you need so we choose the right vehicle.",
    ],
    vehicleAdvice: "On a drive this long, space matters more than price: a Hyundai Staria (7 passengers, about 8 bags) or a GMC Yukon (7 passengers, about 4 bags) for families, a Hiace for larger groups.",
    faqs: [
      { q: "Is Jeddah to Riyadh priced the same as Riyadh to Jeddah?", a: "Not necessarily. Contact us for the latest quotation and we will confirm a fixed price on WhatsApp before you book." },
      { q: "Can you collect us from King Abdulaziz Airport?", a: "Yes. We collect from hotels, homes and the airport. Send your flight number and tell us if your arrival time changes." },
      { q: "Is there a direct train from Jeddah to Riyadh?", a: "Not at the time of writing. The Haramain railway runs between Makkah, Jeddah and Madinah only." },
      { q: "Can we stop in Makkah or Taif on the way?", a: "Tell us your plans when you book and we will quote the route with the extra stops." },
    ],
    locationSlugs: ["jeddah", "riyadh"],
    related: [
      { label: "Riyadh to Jeddah taxi", href: "/routes/riyadh-to-jeddah/" },
      { label: "Jeddah Airport to Makkah taxi", href: "/routes/jeddah-airport-to-makkah/" },
      { label: "Riyadh Airport taxi", href: "/services/airport-transfer/riyadh/" },
      { label: "Long-distance private taxi travel in Saudi Arabia", href: "/blog/long-distance-private-taxi-saudi-arabia/" },
    ],
  },
  {
    slug: "riyadh-to-madinah",
    from: "Riyadh",
    to: "Madinah",
    group: "Long-distance",
    distance: "",
    duration: "",
    summary:
      "A private car from your door in Riyadh to your hotel in Madinah (Medina), for families and groups who want to travel together at their own pace.",
    tips: [
      "Leave early in the morning if you want to reach Madinah before night.",
      "Send the name of your Madinah hotel, so the drop-off point can be agreed in advance.",
      "Staying in Madinah and then going on to Makkah? Mention both legs in one message.",
    ],
    vehicleAdvice: "A Hyundai Staria takes up to 7 passengers and about 8 bags, which leaves room for a family with luggage. Larger groups can ask for a Toyota Hiace (11 passengers, about 12 bags) or a Toyota Coaster (18 passengers, about 20 bags).",
    faqs: [
      { q: "How much is a taxi from Riyadh to Madinah?", a: "The fare is on request. Send your date, passengers and bags on WhatsApp and we reply with the fare for your trip before you book." },
      { q: "Is there a train from Riyadh to Madinah?", a: "There is no direct train at the time of writing. The choices are a private car, a coach or a domestic flight." },
      { q: "Can you drop us at our hotel near the Prophet's Mosque?", a: "Yes, we drop off at your hotel or at the nearest point vehicles can reach. Send the hotel name when you ask for the fare." },
      { q: "Can we continue from Madinah to Makkah with you later?", a: "Yes. Madinah to Makkah is booked as a separate transfer. Tell us both dates and we confirm each one." },
    ],
    locationSlugs: ["riyadh", "madinah"],
    related: [
      { label: "Madinah to Makkah taxi", href: "/routes/madinah-to-makkah/" },
      { label: "Riyadh to Makkah taxi", href: "/routes/riyadh-to-makkah/" },
      { label: "Riyadh Airport taxi", href: "/services/airport-transfer/riyadh/" },
    ],
  },
  {
    slug: "riyadh-to-dammam",
    from: "Riyadh",
    to: "Dammam",
    group: "Long-distance",
    distance: "",
    duration: "",
    summary:
      "A direct private car from Riyadh to Dammam on the Gulf coast: collected at your address, dropped at your address in Dammam or at Dammam Airport.",
    tips: [
      "Give both addresses: crossing Riyadh and Dammam at busy hours can add noticeable time.",
      "For a same-day return, tell us how long you need in Dammam.",
    ],
    vehicleAdvice: "For one to three people with light bags a Toyota Camry (4 seats, about 2 bags) is enough. Choose a GMC Yukon for more room, or a Hyundai Staria if you have more luggage.",
    faqs: [
      { q: "Can you drop me at Dammam Airport?", a: "Yes. Send your flight number and departure time with your request, and we agree the pickup time in Riyadh with you." },
      { q: "What is the fare from Riyadh to Dammam?", a: "This route is Fare on Request. Tell us the date, vehicle or group size and both addresses on WhatsApp, and we send the fare before you confirm." },
      { q: "Can I book a return trip on the same day?", a: "Ask when you request the fare. Tell us how long you will stay in Dammam and we confirm whether it can be arranged." },
    ],
    locationSlugs: ["riyadh", "dammam"],
    related: [
      { label: "Dammam Airport taxi", href: "/services/airport-transfer/dammam/" },
      { label: "Riyadh to Dammam guide: car, train or flight", href: "/blog/riyadh-to-dammam-taxi-guide/" },
    ],
  },
  {
    slug: "dammam-to-riyadh",
    from: "Dammam",
    to: "Riyadh",
    group: "Long-distance",
    distance: "",
    duration: "",
    summary:
      "Private pickup at your address in Dammam or at Dammam Airport (DMM), and a direct drive to your address in Riyadh.",
    tips: [
      "Send a map pin for your pickup address in Dammam, or your flight number for an airport pickup.",
      "Name the district in Riyadh: the capital is large and it changes the arrival time.",
      "Tell us about any fixed appointment in Riyadh, so the departure time can be discussed.",
    ],
    vehicleAdvice: "A Toyota Camry or Ford Taurus (4 seats, about 2 bags) suits one to three people with light bags. For a family with suitcases, a Hyundai Staria (7 passengers, about 8 bags) leaves more space.",
    faqs: [
      { q: "Do you pick up in Dammam?", a: "Yes, for this trip we pick up at your address in Dammam or at King Fahd International Airport (DMM). Send the location or flight number on WhatsApp when you request the fare." },
      { q: "How much does a taxi from Dammam to Riyadh cost?", a: "We quote it per trip. Message us on WhatsApp with your date, pickup address, passengers and bags to receive the fare." },
      { q: "Which vehicle can I book from Dammam?", a: "Tell us your passengers and bags and we recommend a size. We confirm on WhatsApp which vehicle is available for your date." },
    ],
    locationSlugs: ["dammam", "riyadh"],
    related: [
      { label: "Riyadh Airport taxi", href: "/services/airport-transfer/riyadh/" },
      { label: "Dammam Airport taxi", href: "/services/airport-transfer/dammam/" },
      { label: "Dammam to Makkah taxi", href: "/routes/dammam-to-makkah/" },
    ],
  },
  {
    slug: "dammam-to-makkah",
    from: "Dammam",
    to: "Makkah",
    group: "Long-distance",
    distance: "",
    duration: "",
    summary:
      "A coast-to-coast private transfer from Dammam to Makkah (Mecca), for families and groups who would rather make one road journey than fly and change vehicles.",
    tips: [
      "This is a very long drive across the Kingdom, so agree the rest stops before you book.",
      "If you want to sleep on the way, say so when you ask for the fare, so the stop can be discussed first.",
      "Keep medicines, chargers, water and children's items in the cabin, not in the luggage.",
    ],
    vehicleAdvice: "Space matters more here than on any other route we list inside the Kingdom. A Hyundai Staria or GMC Yukon gives a family more room; for bigger groups ask about a Toyota Hiace or Coaster.",
    faqs: [
      { q: "Can you collect us from Dammam Airport and drive to Makkah?", a: "Yes. Send your flight number, arrival time and the name of your Makkah hotel when you request the fare." },
      { q: "What is the taxi fare from Dammam to Makkah?", a: "Fare on Request. It depends on the vehicle, your group and your stops, so send the details on WhatsApp and we reply with the fare." },
      { q: "Is it better to fly from Dammam?", a: "Flying to Jeddah is faster, and you then need a car from Jeddah Airport to Makkah. The road suits groups with a lot of luggage or people who prefer not to fly." },
      { q: "Can we stop overnight on the way?", a: "Tell us before you book. We confirm on WhatsApp whether an overnight stop can be arranged and what it means for the fare." },
      { q: "Can the driver stop at a Miqat?", a: "Ask us before you book. A Miqat stop is not automatically part of this transfer, and we confirm on WhatsApp what can be arranged." },
    ],
    locationSlugs: ["dammam", "makkah"],
    related: [
      { label: "Dammam to Madinah taxi", href: "/routes/dammam-to-madinah/" },
      { label: "Riyadh to Makkah taxi", href: "/routes/riyadh-to-makkah/" },
      { label: "Jeddah Airport to Makkah taxi", href: "/routes/jeddah-airport-to-makkah/" },
    ],
  },
  {
    slug: "dammam-to-madinah",
    from: "Dammam",
    to: "Madinah",
    group: "Long-distance",
    distance: "",
    duration: "",
    summary:
      "A private long-distance car from Dammam to Madinah (Medina), crossing the Kingdom from the Gulf coast to the Prophet's city in one vehicle.",
    tips: [
      "Share the ages of children and any mobility needs, so enough breaks are allowed for.",
      "Check your hotel's check-in time in Madinah before choosing a departure hour.",
      "If you will also visit Makkah, starting in Madinah and going on afterwards avoids doubling back.",
    ],
    vehicleAdvice: "Pick one size larger than you would for a city trip. A Hyundai Staria works well for up to 5 or 6 people with suitcases, and a Toyota Hiace for a larger family.",
    faqs: [
      { q: "Do you pick up at Dammam Airport for Madinah?", a: "Yes. Share the flight number and landing time together with your Madinah hotel, and we confirm the meeting point on WhatsApp." },
      { q: "How do I get the fare for Dammam to Madinah?", a: "Use the WhatsApp button on this page. The message is already started: add your date, passengers, bags and pickup address, and we reply with the fare." },
      { q: "Are there flights between Dammam and Madinah?", a: "Yes, direct flights operate at the time of writing. Check the airline schedule, then compare the total for your whole group with one private vehicle." },
      { q: "Can we stop overnight between Dammam and Madinah?", a: "Ask us before you book. We confirm on WhatsApp whether an overnight stop can be arranged and what it means for the fare." },
    ],
    locationSlugs: ["dammam", "madinah"],
    related: [
      { label: "Dammam to Makkah taxi", href: "/routes/dammam-to-makkah/" },
      { label: "Riyadh to Madinah taxi", href: "/routes/riyadh-to-madinah/" },
      { label: "Madinah to Makkah taxi", href: "/routes/madinah-to-makkah/" },
    ],
  },
  {
    slug: "riyadh-to-dubai",
    from: "Riyadh",
    to: "Dubai",
    group: "GCC",
    distance: "≈ 1,000 km",
    duration: "≈ 10–12 hours plus border",
    summary:
      "A cross-border private chauffeur transfer to the UAE via the Batha–Ghuwaifat crossing, arranged on request.",
    tips: [
      "Check UAE entry requirements for your nationality before you travel.",
      "Send passport details in advance so the paperwork can be arranged.",
      "Leave early and avoid public holidays when the border is busiest.",
    ],
    vehicleAdvice: "Choose a vehicle with plenty of space for a full day on the road.",
    faqs: [
      { q: "Is this a regular service?", a: "Cross-border trips are arranged on request. Contact us on WhatsApp with your dates and passenger details." },
      { q: "Where can I read more?", a: "See our full Riyadh to Dubai chauffeur transfer guide." },
    ],
    locationSlugs: ["riyadh"],
    related: [{ label: "Riyadh to Dubai guide", href: "/blog/riyadh-to-dubai-chauffeur-transfer-guide/" }],
  },
  {
    slug: "riyadh-to-doha",
    from: "Riyadh",
    to: "Doha, Qatar",
    group: "GCC",
    distance: "≈ 700–800 km",
    duration: "≈ 7–9 hours plus border",
    summary:
      "A cross-border private chauffeur transfer to Qatar via the Salwa crossing, arranged on request.",
    tips: [
      "Check Qatar entry requirements for your nationality before you travel.",
      "Send passport details in advance so the paperwork can be arranged.",
      "Keep documents in your hand luggage, not the boot.",
    ],
    vehicleAdvice: "Choose a comfortable vehicle with enough room for your group and luggage.",
    faqs: [
      { q: "Is this a regular service?", a: "Cross-border trips are arranged on request. Contact us on WhatsApp with your dates and passenger details." },
      { q: "Where can I read more?", a: "See our full Riyadh to Qatar chauffeur service guide." },
    ],
    locationSlugs: ["riyadh"],
    related: [{ label: "Riyadh to Qatar guide", href: "/blog/riyadh-to-qatar-chauffeur-service-guide/" }],
  },
  {
    slug: "riyadh-to-bahrain",
    from: "Riyadh",
    to: "Bahrain",
    group: "GCC",
    distance: "≈ 480–520 km",
    duration: "≈ 5–6 hours plus border",
    summary:
      "A cross-border private chauffeur transfer between Riyadh and Bahrain over the King Fahd Causeway, arranged on request.",
    tips: [
      "Check Bahrain and Saudi entry requirements for your nationality before you travel.",
      "Send passport details in advance so the paperwork can be arranged.",
      "Leave early and avoid weekends and public holidays, when the causeway is busiest.",
    ],
    vehicleAdvice: "Choose a comfortable vehicle with enough room for your group and luggage.",
    faqs: [
      { q: "Is this a regular service?", a: "Cross-border trips are arranged on request. Contact us on WhatsApp with your dates and passenger details." },
      { q: "Which route do you take?", a: "The road link between Saudi Arabia and Bahrain is the King Fahd Causeway, so the trip goes via the Eastern Province and the causeway border." },
    ],
    locationSlugs: ["riyadh"],
    related: [
      { label: "Riyadh Airport taxi", href: "/services/airport-transfer/riyadh/" },
      { label: "Choose a vehicle for the long road trip", href: "/fleet/" },
      { label: "Riyadh to Kuwait chauffeur transfer", href: "/routes/riyadh-to-kuwait/" },
      { label: "Doha to Riyadh chauffeur service guide", href: "/blog/doha-to-riyadh-chauffeur-service-guide/" },
    ],
  },
  {
    slug: "riyadh-to-kuwait",
    from: "Riyadh",
    to: "Kuwait",
    group: "GCC",
    distance: "≈ 600–650 km",
    duration: "≈ 6–7 hours plus border",
    summary:
      "A cross-border private chauffeur transfer by road from Riyadh to Kuwait, arranged on request.",
    tips: [
      "Check Kuwait entry requirements and visa rules for your nationality before you travel.",
      "Send passport details in advance so the paperwork can be arranged.",
      "Keep documents in your hand luggage, not the boot.",
    ],
    vehicleAdvice: "Choose a comfortable vehicle with enough room for your group and luggage on a long road journey.",
    faqs: [
      { q: "Is this a regular service?", a: "Cross-border trips are arranged on request. Contact us on WhatsApp with your dates and passenger details." },
      { q: "How long is the drive from Riyadh to Kuwait?", a: "Usually about six to seven hours on the road, plus the time needed at the border, which varies by day and season." },
    ],
    locationSlugs: ["riyadh"],
    related: [
      { label: "Riyadh Airport taxi", href: "/services/airport-transfer/riyadh/" },
      { label: "Choose a vehicle for the long road trip", href: "/fleet/" },
      { label: "Riyadh to Bahrain chauffeur transfer", href: "/routes/riyadh-to-bahrain/" },
    ],
  },
  {
    slug: "bahrain-to-riyadh",
    from: "Bahrain",
    to: "Riyadh",
    group: "GCC",
    distance: "≈ 480–520 km",
    duration: "≈ 5–6 hours plus border",
    summary:
      "A cross-border private chauffeur transfer between Riyadh and Bahrain over the King Fahd Causeway, arranged on request.",
    tips: [
      "Check Bahrain and Saudi entry requirements for your nationality before you travel.",
      "Send passport details in advance so the paperwork can be arranged.",
      "Keep passports and travel documents in your hand luggage, not the boot.",
    ],
    vehicleAdvice: "Choose a comfortable vehicle with enough room for your group and luggage.",
    faqs: [
      { q: "Is this a regular service?", a: "Cross-border trips are arranged on request. Contact us on WhatsApp with your dates and passenger details." },
      { q: "Which route do you take?", a: "The road link between Saudi Arabia and Bahrain is the King Fahd Causeway, so the trip goes via the Eastern Province and the causeway border." },
    ],
    locationSlugs: ["riyadh"],
    related: [
      { label: "Riyadh Airport taxi", href: "/services/airport-transfer/riyadh/" },
      { label: "Choose a vehicle for the long road trip", href: "/fleet/" },
      { label: "Dubai to Riyadh chauffeur transfer", href: "/routes/dubai-to-riyadh/" },
    ],
  },
  {
    slug: "riyadh-to-abu-dhabi",
    from: "Riyadh",
    to: "Abu Dhabi",
    group: "GCC",
    distance: "≈ 900–1,000 km",
    duration: "≈ 9–11 hours plus border",
    summary:
      "A cross-border private chauffeur transfer between Riyadh and Abu Dhabi via the Batha–Ghuwaifat crossing, arranged on request.",
    tips: [
      "Check UAE entry requirements for your nationality before you travel.",
      "Send passport details in advance so the paperwork can be arranged.",
      "Leave early and avoid public holidays when the border is busiest.",
    ],
    vehicleAdvice: "Choose a comfortable vehicle with enough room for your group and luggage on a long road journey.",
    faqs: [
      { q: "Is this a regular service?", a: "Cross-border trips are arranged on request. Contact us on WhatsApp with your dates and passenger details." },
      { q: "Where can I read more?", a: "See our full Riyadh to Abu Dhabi chauffeur transfer guide." },
    ],
    locationSlugs: ["riyadh"],
    related: [{ label: "Riyadh to Abu Dhabi chauffeur transfer guide", href: "/blog/riyadh-to-abu-dhabi-chauffeur-transfer-guide/" }],
  },
  {
    slug: "abu-dhabi-to-riyadh",
    from: "Abu Dhabi",
    to: "Riyadh",
    group: "GCC",
    distance: "≈ 900–1,000 km",
    duration: "≈ 9–11 hours plus border",
    summary:
      "A cross-border private chauffeur transfer between Abu Dhabi and Riyadh via the Ghuwaifat–Al Batha crossing, arranged on request. Door to door, with a fixed quote agreed before you confirm.",
    tips: [
      "Check Saudi entry requirements for your nationality before you travel.",
      "Send passport details in advance so the paperwork can be arranged.",
      "Keep documents in your hand luggage, not the boot.",
      "Leave early and avoid public holidays and school breaks, when the border is busiest.",
    ],
    vehicleAdvice: "Choose a comfortable vehicle with enough room for your group and luggage on a long road journey.",
    faqs: [
      { q: "How much does a private taxi from Abu Dhabi to Riyadh cost?", a: "We do not publish a fixed fare for this cross-border route, because it depends on the vehicle, your group, the pickup and drop-off points, the date and the border. Contact us for the latest quotation: send your details on WhatsApp and we agree a fixed fare for the vehicle before you confirm." },
      { q: "How long does the journey take, including the border crossing?", a: "Allow about 9 to 11 hours of driving over roughly 900 to 1,000 km, plus border time at Ghuwaifat–Al Batha. Border time varies, from under an hour to several hours depending on the day, public holidays and how many vehicles arrive at once. Plan for a full travel day. Actual times depend on your pickup and drop-off points, traffic and border conditions, and we cannot guarantee them." },
      { q: "Can UAE residents travel to Saudi Arabia by private car?", a: "Residents can travel by road through the Ghuwaifat–Al Batha crossing, but entry into Saudi Arabia depends on each traveller's nationality and visa or entry permission, not on UAE residency alone. Check the current requirements for your passport with the official UAE and Saudi sources. We cannot guarantee visa approval or border clearance." },
      { q: "Which documents are required at Ghuwaifat–Al Batha?", a: "Generally a valid passport for every passenger, the Saudi entry permission your nationality needs, UAE residence details for residents, and the vehicle's registration and insurance. The exact documents depend on nationality, residency and who owns the vehicle, so confirm the current official requirements before you travel and send us the passenger list when you book." },
      { q: "Can families book a private vehicle with luggage?", a: "Yes. A Toyota Camry takes 4 passengers and about 2 bags, a Hyundai Staria 7 passengers and about 8 bags, a GMC Yukon 7 passengers and about 4 bags, and a Toyota Hiace 11 passengers and about 12 bags. Tell us your group size and luggage when you ask for a quote." },
      { q: "Can I book a return transfer from Riyadh to Abu Dhabi?", a: "Yes, on request. Send us your outbound and return dates and we quote both directions. You can also book the single journey in either direction." },
      { q: "Is this a regular service?", a: "Cross-border trips are arranged on request. Contact us on WhatsApp with your dates and passenger details." },
    ],
    locationSlugs: ["riyadh"],
    related: [
      { label: "Abu Dhabi to Riyadh chauffeur transfer guide", href: "/blog/abu-dhabi-to-riyadh-chauffeur-transfer-guide/" },
      { label: "Riyadh to Abu Dhabi chauffeur transfer guide", href: "/blog/riyadh-to-abu-dhabi-chauffeur-transfer-guide/" },
      { label: "Riyadh Airport taxi", href: "/services/airport-transfer/riyadh/" },
      { label: "Dubai to Riyadh private transfer", href: "/routes/dubai-to-riyadh/" },
      { label: "Doha to Riyadh private transfer", href: "/routes/doha-to-riyadh/" },
    ],
  },
  {
    slug: "dubai-to-riyadh",
    from: "Dubai",
    to: "Riyadh",
    group: "GCC",
    distance: "≈ 1,000 km",
    duration: "≈ 10–12 hours plus border",
    summary:
      "A cross-border private chauffeur transfer between Dubai and Riyadh via the Ghuwaifat–Batha crossing, arranged on request.",
    tips: [
      "Check Saudi entry requirements for your nationality before you travel.",
      "Send passport details in advance so the paperwork can be arranged.",
      "Leave early and avoid public holidays when the border is busiest.",
    ],
    vehicleAdvice: "Choose a comfortable vehicle with enough room for your group and luggage on a long road journey.",
    faqs: [
      { q: "Is this a regular service?", a: "Cross-border trips are arranged on request. Contact us on WhatsApp with your dates and passenger details." },
      { q: "Where can I read more?", a: "See our full Dubai to Riyadh chauffeur transfer guide." },
    ],
    locationSlugs: ["riyadh"],
    related: [{ label: "Dubai to Riyadh chauffeur transfer guide", href: "/blog/dubai-to-riyadh-chauffeur-transfer-guide/" }],
  },
  {
    slug: "doha-to-riyadh",
    from: "Doha, Qatar",
    to: "Riyadh",
    group: "GCC",
    distance: "≈ 700–800 km",
    duration: "≈ 7–9 hours plus border",
    summary:
      "A cross-border private chauffeur transfer between Doha and Riyadh via the Abu Samra–Salwa crossing, arranged on request.",
    tips: [
      "Check Saudi entry requirements for your nationality before you travel.",
      "Send passport details in advance so the paperwork can be arranged.",
      "Keep documents in your hand luggage, not the boot.",
    ],
    vehicleAdvice: "Choose a comfortable vehicle with enough room for your group and luggage on a long road journey.",
    faqs: [
      { q: "Is this a regular service?", a: "Cross-border trips are arranged on request. Contact us on WhatsApp with your dates and passenger details." },
      { q: "Where can I read more?", a: "See our full Doha to Riyadh chauffeur service guide." },
    ],
    locationSlugs: ["riyadh"],
    related: [{ label: "Doha to Riyadh chauffeur service guide", href: "/blog/doha-to-riyadh-chauffeur-service-guide/" }],
  },
  {
    slug: "jeddah-hotel-to-jeddah-airport",
    from: "Jeddah hotel",
    to: "Jeddah Airport",
    group: "Intercity",
    distance: "≈ 20–40 km",
    duration: "≈ 30–60 min",
    summary:
      "A private departure transfer from your Jeddah hotel to King Abdulaziz International Airport, timed for your flight with your luggage handled by the driver.",
    tips: [
      "Allow extra time in rush hour, Ramadan and Hajj season, and tell us your flight time when you book.",
      "Send us your hotel name, area and flight details so the driver can plan the pickup time with you.",
      "Be ready in the lobby with your luggage a few minutes before the agreed pickup time.",
    ],
    vehicleAdvice: "Choose a vehicle with room for all your luggage, which is usually heavier on the way home because of gifts and Zamzam.",
    faqs: [
      { q: "How early should I leave my Jeddah hotel for the airport?", a: "It depends on your hotel and the traffic. Tell us your flight time and we will agree a pickup time with enough buffer for check-in, and allow more in busy seasons." },
      { q: "Can you pick me up from the hotel entrance?", a: "Yes. We pick up from your hotel, or from the nearest accessible point if vehicles cannot reach the door." },
      { q: "Where can I read more?", a: "See our Jeddah hotel to Jeddah Airport transfer guide." },
    ],
    locationSlugs: ["jeddah"],
    related: [
      { label: "Jeddah hotel to Jeddah Airport transfer guide", href: "/blog/jeddah-hotel-to-jeddah-airport-transfer-guide/" },
      { label: "Jeddah Airport transfer service", href: "/services/airport-transfer/jeddah/" },
    ],
  },
];

export const routeGroups: RouteGroup[] = ["Umrah", "Intercity", "Long-distance", "GCC"];

export function getRoute(slug: string): Route | undefined {
  return routes.find((r) => r.slug === slug);
}

export function routeTitle(r: Route): string {
  return `${r.from} to ${r.to}`;
}

export function getRoutesForLocation(locationSlug: string): Route[] {
  return routes.filter((r) => r.locationSlugs.includes(locationSlug));
}
