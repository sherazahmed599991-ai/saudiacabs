// Content for the two city Ziyarat pages. Each city has its own sites, timings,
// tips and questions; nothing is shared between them except the page layout.
//
// Durations follow the existing Ziyarat page: about 4–6 hours in Makkah and
// 4–5 hours in Madinah. The price comes from the pricing page (tripPrices,
// key "ziyarat"), never from this file.

export type ZiyaratStop = { name: string; note: string };

export type ZiyaratCity = {
  slug: "makkah" | "madinah";
  city: string;
  /** Alternative spelling used once in the intro for people who search it. */
  altName: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  duration: string;
  stops: ZiyaratStop[];
  itineraryHeading: string;
  itinerary: { label: string; text: string }[];
  tips: string[];
  faqs: { q: string; a: string }[];
  /** Links to other pages, shown as "Related". */
  related: { label: string; href: string }[];
};

export const ziyaratCities: Record<"makkah" | "madinah", ZiyaratCity> = {
  makkah: {
    slug: "makkah",
    city: "Makkah",
    altName: "Mecca",
    title: "Makkah Ziyarat Taxi | Private Ziyarat Tour in Mecca",
    description:
      "Private Makkah (Mecca) Ziyarat taxi: Jabal al-Nour, Jabal Thawr, Mina, Arafat and Muzdalifah with a driver who knows the sites. 4–6 hours. WhatsApp 24/7.",
    h1: "Makkah Ziyarat Taxi — Private Tour of the Holy Sites",
    intro:
      "A private vehicle and driver for your Ziyarat in Makkah (Mecca). The sites sit in different directions around the city, so doing them in one planned trip is far easier than trying to arrange a taxi at each stop. You set the pace and the places, and the driver waits while you visit.",
    duration: "Usually about 4–6 hours, depending on how many sites you visit and how long you spend at each.",
    stops: [
      { name: "Jabal al-Nour and the Cave of Hira", note: "The mountain where the first revelation was received. Reaching the cave means a steep climb on foot, roughly 30 to 60 minutes each way for a fit adult, so many visitors view the mountain from the base. Go early and bring water." },
      { name: "Jabal Thawr", note: "South of Makkah, the cave where the Prophet ﷺ sheltered during the Hijra. The ascent is far more demanding than Jabal al-Nour and takes several hours round trip, so most visitors see it from the foot of the mountain." },
      { name: "Mina, Muzdalifah and Arafat", note: "The sites of the Hajj rites, spread over a wide area. A vehicle covers all three in one trip. They are heavily restricted around the Hajj days, so plan these visits outside the Hajj season." },
      { name: "Masjid al-Jinn", note: "The mosque marking the place where a group of jinn are said to have listened to the Quran. A short stop in the city." },
      { name: "Jannat al-Mu'alla", note: "The historic cemetery of Makkah where members of the Prophet's family and companions are buried. Visitors pay respects from outside; follow the site's rules and staff instructions." },
      { name: "Tan'im (Masjid A'ishah)", note: "A common point outside the Haram boundary from which pilgrims already in Makkah enter Ihram for an additional Umrah. Useful if you plan another Umrah during your stay." },
    ],
    itineraryHeading: "How a Makkah Ziyarat trip usually runs",
    itinerary: [
      { label: "Morning start", text: "Leave after Fajr. The air is cooler, the roads are quiet and Jabal al-Nour is far easier to climb before the heat builds." },
      { label: "Mid-morning", text: "Jabal Thawr and Masjid al-Jinn, then a break for water and breakfast." },
      { label: "Late morning", text: "Drive through Mina, Muzdalifah and Arafat. Allow an hour to an hour and a half for the three areas together." },
      { label: "Return", text: "Back to your hotel in time to rest before Dhuhr, or on to the Haram if you wish. Tell us the time you need to be back." },
    ],
    tips: [
      "Go early. Most of the sites are outdoors, and Makkah is hot for much of the year.",
      "Wear comfortable closed shoes if you plan to climb, and carry water and sun protection.",
      "Keep valuables and documents in the cabin, not on the mountain path or in the boot.",
      "Entry to the central area of Makkah is limited to Muslims. We cannot take passengers where entry is not permitted.",
      "Tell us if anyone in your group has limited mobility so we plan shorter walks or viewing stops.",
    ],
    faqs: [
      { q: "How long does a Makkah Ziyarat trip take?", a: "Usually four to six hours. A short trip to two or three sites takes less, and a trip that includes the climb at Jabal al-Nour takes longer." },
      { q: "Can I choose which Makkah Ziyarat sites to visit?", a: "Yes. The trip is private, so tell us the places you want and we plan the order and the timing around them." },
      { q: "Is the climb at Jabal al-Nour suitable for older family members?", a: "It is steep, and many visitors, including older relatives, prefer to view the mountain from the base. Tell us who is travelling and we will suggest the best stops." },
      { q: "Can we visit Mina, Arafat and Muzdalifah during Hajj?", a: "Access is heavily restricted around the Hajj days, so these areas are visited outside that period. Ask us on WhatsApp for current conditions before you plan." },
      { q: "Can I combine Ziyarat with my airport transfer?", a: "Yes. Many pilgrims book the Ziyarat on a free day between their arrival and their departure flights. Send your dates and we will quote everything together." },
      { q: "What is the difference between a Ziyarat taxi and a group tour?", a: "A Ziyarat taxi is private for you and your group, with no fixed schedule and no waiting for other passengers. A group tour follows a set timetable shared with strangers." },
    ],
    related: [
      { label: "Ziyarat tours overview", href: "/services/ziyarat-tours/" },
      { label: "Madinah Ziyarat taxi", href: "/services/ziyarat-tours/madinah/" },
      { label: "Complete Ziyarat guide to Makkah's holy sites", href: "/blog/complete-ziyarat-guide-makkah/" },
      { label: "Jeddah Airport to Makkah taxi", href: "/routes/jeddah-airport-to-makkah/" },
      { label: "Makkah to Madinah taxi", href: "/routes/makkah-to-madinah/" },
      { label: "Taxi service in Makkah", href: "/locations/makkah/" },
    ],
  },

  madinah: {
    slug: "madinah",
    city: "Madinah",
    altName: "Medina",
    title: "Madinah Ziyarat Taxi | Private Ziyarat Tour in Medina",
    description:
      "Private Madinah (Medina) Ziyarat taxi: Quba Mosque, Masjid al-Qiblatayn, Jabal Uhud and the Seven Mosques with a local driver. 4–5 hours. WhatsApp 24/7.",
    h1: "Madinah Ziyarat Taxi — Private Tour of the Holy Sites",
    intro:
      "A private vehicle and driver for your Ziyarat in Madinah (Medina). The historic sites lie on different sides of the city, so a planned route saves hours compared with finding a taxi at every stop. You choose the places and the pace, and the driver waits while you visit and pray.",
    duration: "Usually about 4–5 hours, covering the main sites with time at each.",
    stops: [
      { name: "Masjid Quba", note: "The first mosque built in Islamic history, on the southern side of Madinah. Visitors can pray inside, and the mosque is calmer outside the main prayer times." },
      { name: "Masjid al-Qiblatayn", note: "The Mosque of the Two Qiblas, where the direction of prayer is recorded as changing from Jerusalem to the Kaaba." },
      { name: "Jabal Uhud and the Martyrs' cemetery", note: "The mountain north of the city where the Battle of Uhud took place, with the resting place of the martyrs at its foot. A good stop for a longer pause and a view over the plain." },
      { name: "Masjid al-Fath and the Seven Mosques", note: "The site of the Battle of the Trench (Khandaq), a group of small mosques on the slope of Jabal Sala." },
      { name: "Al-Baqi cemetery", note: "The historic cemetery beside the Prophet's Mosque where many companions are buried. Access is controlled and follows set visiting times, so follow the staff's instructions." },
      { name: "A dates market", note: "Many pilgrims end the trip with a stop to buy Madinah dates and gifts. Tell us if you would like to add one." },
    ],
    itineraryHeading: "How a Madinah Ziyarat trip usually runs",
    itinerary: [
      { label: "Start", text: "Leave after Fajr or in the late afternoon. The sites are outdoors and the middle of the day is hot for much of the year." },
      { label: "First stops", text: "Masjid Quba and Masjid al-Qiblatayn, which are close to each other and to the road back to the city." },
      { label: "Middle of the trip", text: "Jabal Uhud and the Martyrs' cemetery, then Masjid al-Fath and the Seven Mosques." },
      { label: "Finish", text: "A dates market if you wish, then back to your hotel in time for the next prayer at Masjid an-Nabawi." },
    ],
    tips: [
      "Check prayer times before you set the start time, because the mosques are busiest around them.",
      "Dress modestly and wear shoes that are easy to remove, since you will be entering mosques.",
      "Access near Masjid an-Nabawi and Al-Baqi follows set rules and times. Follow staff instructions on the day.",
      "Carry water, especially from late spring to early autumn.",
      "Heading to Makkah after Madinah? Ask us to add a stop at Dhul Hulaifah (Abyar Ali) so you can enter Ihram on the way.",
    ],
    faqs: [
      { q: "How long does a Madinah Ziyarat trip take?", a: "Usually four to five hours for the main sites: Quba, Qiblatayn, Uhud and the Seven Mosques. A dates market or a longer stay at any site adds time." },
      { q: "Which Madinah Ziyarat sites are included?", a: "The usual route covers Masjid Quba, Masjid al-Qiblatayn, Jabal Uhud with the Martyrs' cemetery, and Masjid al-Fath with the Seven Mosques. Tell us if you want to add or skip any." },
      { q: "Can we add a stop at a dates market?", a: "Yes. Many pilgrims buy Madinah dates on the way back. Tell us when you book so we plan the stop and the luggage space." },
      { q: "Can I do the Ziyarat on the day I leave Madinah for Makkah?", a: "Yes. Some pilgrims visit the sites in the morning and continue to Makkah by road in the afternoon. We can plan both parts together, including the Miqat stop." },
      { q: "Can you collect us from Madinah Airport (MED) for the Ziyarat?", a: "Yes. If you land with a few hours to spare, we can combine the airport pickup, your hotel check-in and the Ziyarat. Send your flight number and we will plan the day." },
      { q: "Is there a seat for everyone in a large family?", a: "We have vehicles from 4 to 18 seats. A Hyundai Staria seats 7, a Hiace 11 and a Coaster 18. Tell us the group size and any wheelchairs or strollers." },
    ],
    related: [
      { label: "Ziyarat tours overview", href: "/services/ziyarat-tours/" },
      { label: "Makkah Ziyarat taxi", href: "/services/ziyarat-tours/makkah/" },
      { label: "Madinah Ziyarat guide", href: "/blog/madinah-ziyarat-guide/" },
      { label: "Madinah Airport taxi", href: "/services/airport-transfer/madinah/" },
      { label: "Madinah to Makkah taxi", href: "/routes/madinah-to-makkah/" },
      { label: "Taxi service in Madinah", href: "/locations/madinah/" },
    ],
  },
};
