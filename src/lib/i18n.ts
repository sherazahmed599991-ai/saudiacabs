// Arabic / English support.
//
// Arabic pages live under /ar/ and mirror the English path (/ar/contact/ ↔
// /contact/). A page is only listed here once its Arabic version exists; until
// then, links in Arabic pages point to the English page so nothing is broken.
// Add a path here when you add its Arabic page.

import { fleet } from "@/lib/fleet";

export type Lang = "en" | "ar";

/** English paths that already have an Arabic version at "/ar" + path. */
export const AR_PAGES: readonly string[] = [
  "/",
  "/book-online/",
  "/contact/",
  "/faq/",
  "/fleet/",
  ...fleet.map((v) => `/fleet/${v.slug}/`),
];

export function langFromPath(pathname: string): Lang {
  return pathname === "/ar" || pathname.startsWith("/ar/") ? "ar" : "en";
}

/** "/ar/contact/" -> "/contact/", "/ar/" -> "/" */
export function toEnPath(pathname: string): string {
  if (pathname === "/ar" || pathname === "/ar/") return "/";
  return pathname.startsWith("/ar/") ? pathname.slice(3) : pathname;
}

/** "/contact/" -> "/ar/contact/", "/" -> "/ar/" */
export function toArPath(enPath: string): string {
  return enPath === "/" ? "/ar/" : `/ar${enPath}`;
}

/** Link target for a page, in the given language (falls back to English if there is no Arabic page yet). */
export function hrefFor(lang: Lang, enPath: string): string {
  if (lang !== "ar") return enPath;
  const [path, hash] = enPath.split("#");
  return AR_PAGES.includes(path) ? toArPath(path) + (hash ? `#${hash}` : "") : enPath;
}

/** Where the language switcher should go from the current page. */
export function switchTarget(pathname: string): { lang: Lang; href: string } {
  const en = toEnPath(pathname);
  if (langFromPath(pathname) === "ar") return { lang: "en", href: en };
  return { lang: "ar", href: AR_PAGES.includes(en) ? toArPath(en) : "/ar/" };
}

// Place names that appear in routes, locations and the quote box.
const PLACES_AR: Record<string, string> = {
  Makkah: "مكة المكرمة",
  Madinah: "المدينة المنورة",
  Jeddah: "جدة",
  "Jeddah hotel": "فندق في جدة",
  "Jeddah Airport": "مطار جدة",
  Riyadh: "الرياض",
  Taif: "الطائف",
  AlUla: "العلا",
  Abha: "أبها",
  Tabuk: "تبوك",
  Dammam: "الدمام",
  Dubai: "دبي",
  "Abu Dhabi": "أبوظبي",
  "Doha, Qatar": "الدوحة، قطر",
  Bahrain: "البحرين",
  Kuwait: "الكويت",
  "Bahrain (Manama)": "البحرين (المنامة)",
  "Bahrain Airport (BAH)": "مطار البحرين (BAH)",
  "Jeddah Airport (KAIA)": "مطار جدة (KAIA)",
  "Jeddah Airport (JED)": "مطار جدة (JED)",
  "Madinah Airport (MED)": "مطار المدينة المنورة (MED)",
  "Riyadh Airport (RUH)": "مطار الرياض (RUH)",
  "Dammam Airport (DMM)": "مطار الدمام (DMM)",
  "Taif Airport (TIF)": "مطار الطائف (TIF)",
  "AlUla Airport (ULH)": "مطار العلا (ULH)",
};

export function arPlace(name: string): string {
  return PLACES_AR[name] ?? name;
}

export function placeLabel(lang: Lang, name: string): string {
  return lang === "ar" ? arPlace(name) : name;
}

/** "Makkah to Madinah" in the chosen language. */
export function routeLabel(lang: Lang, from: string, to: string): string {
  return lang === "ar" ? `${arPlace(from)} إلى ${arPlace(to)}` : `${from} to ${to}`;
}

// Shared interface strings (header, footer, floating button).
export const UI = {
  en: {
    home: "Home",
    services: "Services",
    locations: "Locations",
    routes: "Routes",
    company: "Company",
    allServices: "All services",
    allLocations: "All locations",
    allRoutes: "All routes",
    bookOnline: "Book Online",
    getQuote: "Get a Quote",
    whatsapp: "WhatsApp",
    callUs: "Call Us",
    topBar: "Private transfers across Saudi Arabia · Booking enquiries 24/7",
    airportTransfer: "Airport Transfer",
    ziyaratTours: "Ziyarat Tours",
    makkahMadinah: "Makkah–Madinah Transfer",
    miqat: "Miqat Transfer",
    group: "Group Packages",
    fleet: "Our Fleet",
    about: "About Us",
    blog: "Blog",
    faq: "FAQ",
    pricing: "Pricing",
    partners: "Partners",
    contact: "Contact",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    switchLabel: "العربية",
    switchTitle: "Switch to Arabic",
    quickLinks: "Quick Links",
    facebook: "Facebook",
    instagram: "Instagram",
    googleProfile: "Google Business",
    footerServing: "Serving Makkah, Madinah, Jeddah, Riyadh & Dammam — Kingdom of Saudi Arabia",
    rights: "All rights reserved.",
    terms: "Terms & Conditions",
    privacy: "Privacy Policy",
    madeFor: "Made with",
    madeFor2: "for Umrah pilgrims",
    floatGreeting: "Assalamu Alaikum! 👋 How can we help with your ride today? Message us on WhatsApp for a quick, fixed quote.",
    floatMessage: "Salam, I would like to book a ride with Saudia Cabs.",
    floatClose: "Close greeting",
    floatLabel: "WhatsApp me",
  },
  ar: {
    home: "الرئيسية",
    services: "الخدمات",
    locations: "المواقع",
    routes: "المسارات",
    company: "عن الشركة",
    allServices: "جميع الخدمات",
    allLocations: "جميع المواقع",
    allRoutes: "جميع المسارات",
    bookOnline: "احجز أونلاين",
    getQuote: "اطلب عرض سعر",
    whatsapp: "واتساب",
    callUs: "اتصل بنا",
    topBar: "رحلات خاصة في جميع أنحاء المملكة العربية السعودية · استفسارات الحجز على مدار الساعة",
    airportTransfer: "التوصيل من المطار وإليه",
    ziyaratTours: "جولات الزيارة",
    makkahMadinah: "التوصيل بين مكة والمدينة",
    miqat: "التوصيل إلى الميقات",
    group: "باقات المجموعات",
    fleet: "أسطولنا",
    about: "من نحن",
    blog: "المدونة",
    faq: "الأسئلة الشائعة",
    pricing: "الأسعار",
    partners: "الشركاء",
    contact: "اتصل بنا",
    openMenu: "فتح القائمة",
    closeMenu: "إغلاق القائمة",
    switchLabel: "English",
    switchTitle: "التبديل إلى الإنجليزية",
    quickLinks: "روابط سريعة",
    facebook: "فيسبوك",
    instagram: "إنستغرام",
    googleProfile: "ملف Google التجاري",
    footerServing: "نخدم مكة المكرمة والمدينة المنورة وجدة — المملكة العربية السعودية",
    rights: "جميع الحقوق محفوظة.",
    terms: "الشروط والأحكام",
    privacy: "سياسة الخصوصية",
    madeFor: "صُنع بكل",
    madeFor2: "لخدمة المعتمرين",
    floatGreeting: "السلام عليكم! 👋 كيف نساعدك في رحلتك اليوم؟ راسلنا على واتساب للحصول بسرعة على عرض سعر ثابت.",
    floatMessage: "السلام عليكم، أرغب في حجز رحلة مع سعودية كابس.",
    floatClose: "إغلاق الرسالة",
    floatLabel: "راسلنا على واتساب",
  },
} as const;

export type UiStrings = (typeof UI)["en"];
