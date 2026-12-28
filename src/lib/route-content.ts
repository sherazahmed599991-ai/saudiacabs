// In-depth, route-specific sections shown on a route page between "Choosing a
// vehicle" and "How booking works". Each route has its own text: nothing here is
// a template with the city names swapped.
//
// Facts used here and where they come from:
//  - Distances and times: the same approximate road figures as routes.ts.
//  - Vehicle seats and luggage: the fleet page (Camry 4 seats / 2 bags, Staria
//    7 / 8, Yukon 7 / 4, Hiace 11 / 12, Coaster 18 / 20).
//  - Haramain High Speed Railway: five stations (Makkah, Jeddah Al-Sulaymaniyah,
//    King Abdulaziz Airport, King Abdullah Economic City, Madinah); Makkah to
//    Madinah about two to two and a half hours station to station. Times vary by
//    service, so the text always points to the operator's timetable.
//  - Riyadh to Jeddah: about 950 km, mostly Highway 40; no direct train.
//  - No prices are written here. Prices come from the pricing page only.

export type RouteSection = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  table?: { head: string[]; rows: string[][] };
};

export const routeSections: Record<string, RouteSection[]> = {
  "makkah-to-madinah": [
    {
      heading: "What the Makkah to Madinah drive is like",
      paragraphs: [
        "The two holy cities are about 450 km apart, and the road between them is a modern highway with fuel stations, rest areas and prayer rooms along the way. The scenery is open desert and rocky hills, turning to dark volcanic lava fields as you approach Madinah. It is a drive about comfort rather than sightseeing, so most families treat it as a rest between the two halves of their trip.",
        "Plan on four to five hours of driving. A prayer break, fuel and something to eat usually add another 45 to 90 minutes, so leave a margin if you have a hotel check-in or an appointment on arrival.",
        "Your driver collects you from your hotel in Makkah, wherever it is in the city. Where road closures keep vehicles away from the Haram doors, we agree the nearest accessible pickup point with you beforehand. In Madinah we drop you at your hotel, or as close as vehicles can get when access near the Prophet's Mosque is restricted.",
      ],
    },
    {
      heading: "Taxi, Haramain train or coach: which suits you?",
      paragraphs: [
        "We are a taxi company, so here is an honest comparison. The Haramain high-speed train is faster station to station, and for one traveller with a single bag it can be the quicker choice. A private car wins when you travel as a family, have elderly parents or children, carry Zamzam and gifts, or want a hotel-to-hotel trip without arranging transport at either end.",
      ],
      table: {
        head: ["Option", "Typical time", "Best for", "Keep in mind"],
        rows: [
          ["Private taxi", "About 4–5 hours by road, plus stops", "Families, groups, heavy luggage, flexible stops", "Slower than the train; the fare is per vehicle, so it is shared across the group"],
          ["Haramain high-speed train", "Roughly 2 to 2.5 hours station to station", "Light luggage, travellers close to the stations", "Stations are not at the hotel door, so you still need a ride at both ends; seats follow the timetable"],
          ["Intercity coach", "Longer than a taxi, with scheduled stops", "Tight budgets", "Fixed timetable and departure points; luggage allowance and breaks are set by the operator"],
        ],
      },
      bullets: [
        "Train times and tickets change, so check the operator's official timetable before you plan around it.",
        "For a longer comparison, read our guide to [private taxi vs shared transport for Umrah pilgrims](/blog/private-taxi-vs-shared-transport-umrah/).",
        "If you are flying into Jeddah first, our [Jeddah to Madinah taxi](/routes/jeddah-to-madinah/) avoids a change of vehicle between the airport and Madinah.",
      ],
    },
    {
      heading: "Choosing the right vehicle for Makkah to Madinah",
      paragraphs: ["The seats and luggage space below are the figures on our fleet page. Tell us your numbers when you ask for a quote and we will confirm the right fit."],
      bullets: [
        "Toyota Camry: up to 4 passengers, about 2 bags. A couple, or two travellers with light luggage.",
        "Hyundai Staria: up to 7 passengers, about 8 bags. The usual choice for families, because the luggage space matches the seats.",
        "GMC Yukon: up to 7 passengers, about 4 bags. More comfort and presence for fewer suitcases.",
        "Toyota Hiace: up to 11 passengers, about 12 bags. Extended families and small groups.",
        "Toyota Coaster: up to 18 passengers, about 20 bags. Larger Umrah groups travelling together.",
      ],
    },
    {
      heading: "When to leave Makkah",
      bullets: [
        "After Fajr: the early hours are cooler, and you reach Madinah by late morning with time to rest before the next prayer.",
        "After Dhuhr: you arrive before sunset and can settle in before Maghrib. In summer the afternoon is hot, so keep water in the cabin and ask for a stop if anyone feels unwell.",
        "Ramadan, school holidays and the weeks around Hajj are the busiest times on the road and at hotels, so book earlier and allow extra time.",
        "Ask your Madinah hotel about check-in. Many hotels have a fixed afternoon check-in, so arriving early may mean waiting for your room.",
        "Keep water, medicines and travel documents in the cabin with you rather than in the boot.",
      ],
    },
    {
      heading: "Arriving in Madinah",
      paragraphs: [
        "Most pilgrims head straight to Masjid an-Nabawi after checking in. The streets around the mosque are crowded at prayer times, so tell us your hotel name and area in advance and we will plan the drop-off. If you plan to visit Quba Mosque, Jabal Uhud and the other sites, see our [Madinah Ziyarat taxi](/services/ziyarat-tours/madinah/). Travelling back the other way later? The [Madinah to Makkah taxi](/routes/madinah-to-makkah/) page covers the return journey, where a Miqat stop at Dhul Hulaifah (Abyar Ali) is available.",
      ],
    },
  ],

  "madinah-to-makkah": [
    {
      heading: "The Miqat on the road from Madina to Makkah",
      paragraphs: [
        "For pilgrims travelling from Madinah to Makkah to perform Umrah, the Miqat is Dhul Hulaifah, also called Abyar Ali, on the outskirts of Madinah on the road to Makkah. It has a mosque with washing and toilet facilities (see our [Dhul Hulaifah Miqat guide](/blog/dhul-hulaifah-miqat-guide/) for the practical details). We provide a [Miqat stop at Dhul Hulaifah](/services/miqat-transfer/) on this route. Tell us when you book that you want it, and ask us whether there is a charge.",
        "There are two common ways to do it. Some travellers wash and put on Ihram at their Madinah hotel and stop at the Miqat only to pray and make their intention. Others change at the Miqat itself. Questions about the rulings of Ihram are for you, your scholar or your group leader.",
        "Allow 30 to 60 minutes at the Miqat, and longer in Ramadan and other busy seasons, when the mosque and its facilities are crowded.",
      ],
    },
    {
      heading: "Arriving at your Makkah hotel",
      paragraphs: [
        "The drive to Makkah takes roughly four to five hours, depending on traffic and your own stops. Many pilgrims prefer to go to the hotel first, leave their luggage and rest briefly before heading to the Haram for Umrah. Others go straight to the Haram. Tell your driver which you want so the route and the drop-off point are agreed in advance.",
        "Expect security checkpoints on the approach to Makkah. Keep each traveller's passport or residence ID and your Umrah permit details somewhere you can reach them, not in the boot. Entry to the central area of Makkah is limited to Muslims, and we cannot take passengers where entry is not permitted.",
      ],
    },
    {
      heading: "Taxi, train or coach from Madinah to Makkah",
      table: {
        head: ["Option", "Typical time", "Ihram and the Miqat", "Keep in mind"],
        rows: [
          ["Private taxi", "About 4–5 hours by road, plus the Miqat stop if you want it", "A stop at Dhul Hulaifah is available; tell us when you book", "Slower than the train; fare is per vehicle"],
          ["Haramain high-speed train", "Roughly 2 to 2.5 hours station to station", "Ask the operator how your Ihram plans fit the train timetable", "You still need rides to and from the stations"],
          ["Intercity coach", "Longer, with scheduled stops", "Stops are fixed, so ask whether the Miqat is included", "Timetable and departure points are not flexible"],
        ],
      },
      paragraphs: ["For a family or a group that wants to travel and arrive together, a private vehicle is usually the least complicated option."],
    },
    {
      heading: "Vehicle and luggage tips for this direction",
      bullets: [
        "Pack your Ihram clothing and a change of clothes where you can reach them, not at the bottom of a suitcase.",
        "Madinah shoppers usually add dates, prayer mats and gifts, so allow more luggage space than on the way in. A Staria takes about 8 bags and seats 7, which suits most families.",
        "Large groups travelling together to Umrah usually choose a Hiace (up to 11 passengers) or a Coaster (up to 18).",
        "Tell us about elderly or disabled travellers and young children so the stops and the vehicle suit them.",
      ],
    },
    {
      heading: "When to leave Madinah",
      bullets: [
        "After Fajr: you usually arrive in Makkah around midday.",
        "After Dhuhr: you arrive in the evening, and many pilgrims begin Umrah at night when the Haram is less hot. Tell us your expected arrival so your hotel can prepare.",
        "Landing at Madinah Airport (MED) and heading straight to Makkah? We can collect you at the airport and go directly. See our [Madinah Airport taxi](/services/airport-transfer/madinah/) page.",
      ],
    },
  ],

  "jeddah-to-madinah": [
    {
      heading: "Where we pick you up in Jeddah",
      paragraphs: [
        "A Jeddah to Madinah taxi can start anywhere in the city: a hotel on the Corniche, an apartment, a family home or King Abdulaziz International Airport (KAIA). The journey is about 400 to 430 km and takes four to five hours. If you are arriving by air, send us your flight number and message us if your landing time changes.",
      ],
    },
    {
      heading: "Road or Haramain train from Jeddah?",
      paragraphs: [
        "The Haramain train connects Jeddah (Al-Sulaymaniyah station and the KAIA station) with Madinah in roughly two hours on some services, and it is a good option for light travellers. The trade-off is the transfer at each end between the station and your hotel. A private car takes your whole group, with its luggage and any stops, from the pickup point to the door. Check the operator's official timetable for current train times.",
      ],
    },
    {
      heading: "Planning the day",
      bullets: [
        "Plan a prayer and rest stop in the middle of the journey. Families usually want one longer break.",
        "Leave early if you want to reach Madinah before a particular prayer, or travel overnight if you prefer a cooler drive. You can send booking enquiries on WhatsApp at any hour.",
        "For two travellers a Camry is enough, but a Staria suits families and anyone with more than two bags.",
      ],
    },
  ],

  "riyadh-to-jeddah": [
    {
      heading: "Riyadh to Jeddah by road: the facts",
      paragraphs: [
        "The road distance is about 950 km, mostly on Highway 40. Most estimates put the driving time at nine to ten hours without stops, and ten to twelve hours once you add fuel, prayers and meals. The route climbs and descends: from the central plateau around Riyadh across the western mountains and down to the Red Sea coast at Jeddah, so the last part of the drive is busier and more winding than the first.",
        "A private transfer (see also [Jeddah to Riyadh](/routes/jeddah-to-riyadh/) for the return) is a good fit for families, groups and business travellers who want to travel together with their luggage, and for anyone who prefers one door-to-door journey to a flight with airport transfers at both ends.",
      ],
    },
    {
      heading: "Taxi, flight or coach",
      table: {
        head: ["Option", "Typical time", "Best for", "Keep in mind"],
        rows: [
          ["Private taxi", "About 9–10 hours of driving, 10–12 with stops", "Families, groups, heavy luggage, door to door", "The longest option for one or two travellers; a fare is per vehicle"],
          ["Domestic flight", "Under two hours in the air; roughly three to three and a half hours door to door", "One or two travellers who want speed", "Airport transfers at both ends, baggage limits and fixed schedules"],
          ["Intercity coach", "Longer than driving, with scheduled stops", "Solo travellers on a budget", "Fixed timetable; the least flexible"],
        ],
      },
      paragraphs: ["There is no direct train between Riyadh and Jeddah at the time of writing. The Haramain railway links Makkah, Jeddah and Madinah only."],
    },
    {
      heading: "When a taxi makes more sense than flying",
      bullets: [
        "Four or more travellers: a private fare covers the vehicle, not each seat.",
        "Extra luggage: Zamzam, gifts, wheelchairs or sports and trade equipment are easier by road.",
        "Children and elderly travellers who prefer to stop when they need to, rather than follow an airline schedule.",
        "A multi-stop trip, for example Riyadh to Jeddah and on to Makkah or Madinah. Ask us for a combined quote, and read our [long-distance taxi guide](/blog/long-distance-private-taxi-saudi-arabia/).",
      ],
    },
    {
      heading: "How to plan the day",
      bullets: [
        "Start early. Leaving before dawn means you reach Jeddah in the evening with daylight for most of the drive.",
        "Expect a stop every two to three hours for fuel, prayers and a stretch. Tell us if you need more frequent breaks.",
        "If you do not want one long day, an overnight stop is possible. Tell us when you book so we can plan the route.",
        "Share your luggage and passenger count so we choose the right vehicle: a Staria seats 7 with about 8 bags, a Yukon seats 7 with about 4, a Hiace seats 11 with about 12.",
        "Collecting from Riyadh Airport (RUH) instead of a hotel? See our [Riyadh Airport taxi](/services/airport-transfer/riyadh/) page.",
      ],
    },
  ],

  "jeddah-to-makkah": [
    {
      heading: "A Jeddah to Makkah taxi from any pickup point",
      paragraphs: [
        "Jeddah and Makkah are roughly 75 to 95 km apart, depending on where in each city you start and finish. We collect you from a hotel, apartment, family home or King Abdulaziz Airport (KAIA) in Jeddah and take you to your hotel in Makkah, or as close to the Haram as vehicles can go. If you are landing at the airport, our [Jeddah Airport to Makkah](/routes/jeddah-airport-to-makkah/) page explains the arrivals meeting in detail.",
        "This page is for pickups from anywhere in Jeddah, including the airport. Use the same booking process either way: send your date, pickup point, number of passengers and luggage on WhatsApp.",
      ],
    },
    {
      heading: "How long it really takes",
      paragraphs: [
        "In light traffic the drive is about an hour. The last few kilometres into central Makkah can take as long as the rest of the journey, especially around prayer times, on Fridays and during Ramadan and the Hajj season. For an Umrah plan with a set time, such as a Tawaf slot, leave extra time and tell us your target so we can plan the departure.",
      ],
    },
    {
      heading: "Taxi, Haramain train or bus",
      paragraphs: [
        "The Haramain train runs between Jeddah and Makkah in well under an hour on most services, and it is a good choice for light travellers. A private taxi is more practical when you have several people, bags or children: you leave from your door and arrive at the hotel without changing vehicles. Check the operator's official timetable for current train times.",
      ],
    },
    {
      heading: "Entering Makkah: what to have ready",
      bullets: [
        "Security checkpoints are normal on the approach roads. Keep each traveller's passport or residence ID and your Umrah permit details to hand, not in the boot.",
        "Entry to the central area of Makkah is limited to Muslims. We cannot take passengers where entry is not permitted.",
        "Thinking about a Miqat stop? [Ask us before you book](/services/miqat-transfer/) whether it can be arranged. We do not offer one on the transfer from Jeddah Airport to Makkah.",
        "Send your hotel name and area. Roads near the Haram are often closed or restricted, and we agree the nearest accessible drop-off point with you in advance.",
      ],
    },
    {
      heading: "Which vehicle?",
      bullets: [
        "Toyota Camry: up to 4 passengers, about 2 bags.",
        "Hyundai Staria: up to 7 passengers, about 8 bags. The most popular choice for Umrah families.",
        "GMC Yukon: up to 7 passengers, about 4 bags.",
        "Toyota Hiace and Coaster: up to 11 and 18 passengers, for groups.",
      ],
    },
  ],

  "makkah-to-jeddah": [
    {
      heading: "A Makkah to Jeddah taxi for the end of your Umrah",
      paragraphs: [
        "Many pilgrims travel from Makkah to Jeddah in the last days of their trip: to enjoy the city, to see relatives or to be near the airport before a flight. We collect you from your Makkah hotel and drive you to any address in Jeddah. The distance is roughly 75 to 95 km, normally about an hour, longer in busy periods.",
        "If your destination is the airport itself, use our [Makkah to Jeddah Airport taxi](/routes/makkah-to-jeddah-airport/), which is built around flight times. This page is for trips to hotels, homes and attractions in Jeddah.",
      ],
    },
    {
      heading: "Leaving Makkah: pickup points and timing",
      bullets: [
        "Tell us your hotel name and area. Vehicles often cannot reach the Haram doors, so we agree the nearest accessible pickup point in advance.",
        "Leave extra time during Ramadan, Friday afternoons and the Hajj season, when the roads out of Makkah are at their busiest.",
        "Late evening and early morning departures are often quieter than the hours just after the main prayers. You can send booking enquiries on WhatsApp at any hour.",
        "Keep your passports and travel documents in the cabin with you, not in the boot.",
      ],
    },
    {
      heading: "What to see in Jeddah",
      paragraphs: [
        "Jeddah is a good place to spend a day or two after Umrah. Al-Balad, the historic district, is a UNESCO World Heritage site with traditional coral-stone houses and old markets. The Corniche runs along the Red Sea, and the Al-Rahma Mosque, often called the Floating Mosque, stands out on the waterfront. Tell us where you want to go and we can drop you at your hotel, then arrange further trips around the city. Still to visit the holy sites? See our [Makkah Ziyarat taxi](/services/ziyarat-tours/makkah/).",
      ],
    },
    {
      heading: "Train or taxi?",
      paragraphs: [
        "The Haramain train links Makkah and Jeddah in well under an hour, and it works well for light luggage. A private taxi takes you from your Makkah door to your Jeddah address, which matters if you carry Zamzam, gifts or have children and older family members with you. Check the operator's official timetable if you are comparing.",
      ],
    },
  ],

  "jeddah-to-riyadh": [
    {
      heading: "A Jeddah to Riyadh taxi for the long way home",
      paragraphs: [
        "The drive from Jeddah to Riyadh is about 950 km and takes nine to ten hours of driving, more with stops. It climbs from the Red Sea coast over the western mountains onto the central plateau, so the first part of the journey is the winding one and the second is long and straight. Residents of Riyadh returning after Umrah, families moving between the two cities and business travellers choose a private car when they want to travel together and avoid a connection. The [Riyadh to Jeddah taxi](/routes/riyadh-to-jeddah/) page covers the same road in the other direction.",
      ],
    },
    {
      heading: "Starting in Jeddah",
      bullets: [
        "We collect you from a hotel, apartment, home or King Abdulaziz Airport (KAIA). Landing from abroad and going straight to Riyadh? Send your flight number and tell us if your arrival time changes.",
        "Leave early so the longest hours of driving fall in daylight. Ask about overnight departures when you book.",
        "Tell us if you need extra breaks, child seats or room for large luggage.",
      ],
    },
    {
      heading: "Flight, coach or taxi?",
      table: {
        head: ["Option", "Typical time", "Best for", "Keep in mind"],
        rows: [
          ["Private taxi", "About 9–10 hours of driving, 10–12 with stops", "Families, groups, heavy luggage, door to door", "Long for one traveller; the fare is per vehicle"],
          ["Domestic flight", "Under two hours in the air, around three to three and a half hours door to door", "One or two travellers", "Airport transfers at both ends and baggage limits"],
          ["Intercity coach", "Longer than driving, with scheduled stops", "Solo travellers on a budget", "Fixed timetable"],
        ],
      },
      paragraphs: ["There is no direct train between Jeddah and Riyadh at the time of writing."],
    },
    {
      heading: "Price",
      paragraphs: [
        "The fare depends on the vehicle, the group and the pickup point, and it is not necessarily the same as the fare in the opposite direction. Contact us for the latest quotation and we will confirm a fixed price on WhatsApp before you book.",
      ],
    },
  ],

  "jeddah-airport-to-makkah": [
    {
      heading: "From landing at KAIA to your Makkah hotel",
      paragraphs: [
        "Your pickup point and fare are agreed on WhatsApp when you book, so there is nothing to negotiate at the terminal. Message us once you have landed, or as soon as you hear of a delay, and let us know if the passport queue is slow.",
        "Most delays on this route build up in the last few kilometres near the Haram, mainly around prayer times, on Fridays and in Ramadan. Vehicles cannot always reach the hotel door, so send us the hotel name and area and we will agree the nearest accessible drop-off point.",
      ],
    },
    {
      heading: "Private taxi or Haramain train from the airport?",
      table: {
        head: ["Option", "Typical time", "Best for", "Keep in mind"],
        rows: [
          ["Private taxi", "About 60–90 minutes by road", "Families, groups, heavy luggage, elderly travellers", "Traffic near the Haram can add time; the fare is per vehicle"],
          ["Haramain high-speed train", "Roughly 45 minutes from the airport station", "Light luggage and flexible arrival plans", "You still need a ride from the Makkah station to your hotel, and seats follow the timetable"],
        ],
      },
      paragraphs: ["Train times and tickets change, so check the operator's official timetable. For more on arrivals and what to prepare, read the [Jeddah Airport to Makkah guide](/blog/jeddah-airport-to-makkah-transfer-guide/)."],
    },
    {
      heading: "What to send us before you fly",
      bullets: [
        "Flight number, arrival date and expected landing time.",
        "Makkah hotel name and area.",
        "Number of passengers and bags. A Camry takes about 2 bags, a Staria about 8 and a Hiace about 12.",
        "Any later journeys, such as [Makkah to Madinah](/routes/makkah-to-madinah/) or the [return to Jeddah Airport](/routes/makkah-to-jeddah-airport/), so we can quote them together.",
      ],
    },
  ],

  "jeddah-airport-to-madinah": [
    {
      heading: "Going to Madinah first after landing in Jeddah",
      paragraphs: [
        "Some pilgrims visit Madinah first and travel to Makkah afterwards. If that is your plan, ask us to quote the [Madinah to Makkah taxi](/routes/madinah-to-makkah/) at the same time.",
        "The road from the airport is about 400 to 430 km. After a long flight, four to five hours in a car is a real part of the day, so plan a light evening in Madinah rather than a fixed appointment.",
      ],
    },
    {
      heading: "Road, train or a flight to Madinah",
      table: {
        head: ["Option", "Good to know", "Best for"],
        rows: [
          ["Private taxi from KAIA", "One vehicle from the airport to your hotel, with stops when you need them", "Families, groups, heavy luggage, late arrivals"],
          ["Haramain high-speed train", "Leaves from the airport station; faster on the rails, with a ride needed at the Madinah end", "Light travellers whose landing time fits the timetable"],
          ["Flying into Madinah (MED)", "Avoids the long road journey if your airline serves it", "Anyone who has not booked flights yet"],
        ],
      },
      paragraphs: ["If you can still choose your flights, compare landing at [Madinah Airport](/services/airport-transfer/madinah/), which is much closer to the Prophet's Mosque. Check the train operator's timetable before you rely on a connection."],
    },
    {
      heading: "Making the long drive comfortable",
      bullets: [
        "Ask for one longer stop for prayer and food, and more if you travel with children or older relatives.",
        "Choose the vehicle by bags as well as seats: a Staria seats 7 with about 8 bags, while a Yukon seats 7 with about 4.",
        "Keep medicines, chargers and a warm layer in the cabin.",
      ],
    },
  ],

  "madinah-to-jeddah": [
    {
      heading: "Flying home from Jeddah after Madinah",
      paragraphs: [
        "Many Umrah trips end in Madinah while the flight home leaves from Jeddah. The drive to King Abdulaziz Airport is about 400 to 430 km and takes four to five hours before stops, so work backwards from your airline's check-in time, not from the departure time.",
      ],
      bullets: [
        "Start with the check-in time your airline gives you.",
        "Take off four to five hours for the road, plus time for a prayer and fuel stop.",
        "Add a margin for traffic around Jeddah and for busy seasons such as Ramadan.",
      ],
    },
    {
      heading: "Staying in Jeddah before you leave",
      paragraphs: [
        "If your flight is early in the morning, a night in Jeddah is often easier than an overnight drive. We can take you to a hotel or family home in the city, and a separate [Jeddah hotel to airport transfer](/routes/jeddah-hotel-to-jeddah-airport/) covers the last short journey. Ask for both in one quote.",
      ],
    },
    {
      heading: "Luggage on the way home",
      paragraphs: [
        "Bags are usually heavier at the end of the trip, with dates, gifts and Zamzam. Count them again before you book: a Camry takes about 2 bags and a Staria about 8. Airlines set their own rules for carrying Zamzam, so check with yours before you pack.",
        "Travelling light? The Haramain train also links Madinah with Jeddah and the airport station. A private car is simpler with a family and suitcases, because it runs from your hotel to the terminal without a change.",
      ],
    },
  ],

  "makkah-to-jeddah-airport": [
    {
      heading: "Planning your pickup time from Makkah",
      paragraphs: [
        "Getting out of the Haram area can take longer than you expect, especially straight after a prayer. Avoid a pickup time that falls just as a congregational prayer ends, and allow for a slow walk back to the hotel if you are with older relatives or children.",
        "If you plan a last visit to the Haram, finish it and collect your bags before the pickup time rather than fitting it in between. Staying close to the Haram? Ask your hotel about help with bags, in case the car has to wait at the nearest accessible point.",
      ],
    },
    {
      heading: "Check before you leave the hotel",
      bullets: [
        "Passports, tickets and phones are in your hand luggage, not in the boot.",
        "You know your terminal. King Abdulaziz Airport has more than one, and your airline can confirm which you need.",
        "Your bags fit the vehicle you booked. Tell us if you have more than you expected.",
        "You have checked your airline's rules for Zamzam.",
      ],
      paragraphs: [
        "Not going to the airport? For a hotel or home in the city, use the [Makkah to Jeddah taxi](/routes/makkah-to-jeddah/) page.",
      ],
    },
  ],
};
