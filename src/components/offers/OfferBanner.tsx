import Link from "next/link";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { waUrl } from "@/lib/contact";
import { OFFER_ON, OFFER_VEHICLES, ROUTE_OFFERS, type RouteOffer } from "@/lib/offers";

type Lang = "en" | "ar";
type Vehicle = (typeof OFFER_VEHICLES)[number];

function message(o: RouteOffer, v: Vehicle, lang: Lang, showPrice: boolean) {
  if (!showPrice) {
    return lang === "ar"
      ? `السلام عليكم، أرغب في حجز عرض الرحلة من ${o.fromAr} إلى ${o.toAr} بسيارة ${v.nameAr}.`
      : `Salam, I would like a quote: ${o.from} to ${o.to}, ${v.name}.`;
  }
  return lang === "ar"
    ? `السلام عليكم، أرغب في حجز عرض الرحلة من ${o.fromAr} إلى ${o.toAr} بسيارة ${v.nameAr} بسعر ${v.sar} ر.س.`
    : `Salam, I would like the offer: ${o.from} to ${o.to}, ${v.name}, SAR ${v.sar}.`;
}

function Prices({ offer, lang, showPrice = true }: { offer: RouteOffer; lang: Lang; showPrice?: boolean }) {
  const ar = lang === "ar";
  return (
    <div className="offer-prices">
      {OFFER_VEHICLES.map((v) => (
        <a key={v.name} className="offer-price" href={waUrl(message(offer, v, lang, showPrice))} target="_blank" rel="noopener noreferrer">
          <span className="offer-vehicle">{ar ? v.nameAr : v.name}</span>
          {showPrice && <strong>{ar ? `${v.sar} ر.س` : `SAR ${v.sar}`}</strong>}
          <span className="offer-seats">{ar ? `حتى ${v.seats} ركاب` : `Up to ${v.seats} passengers`}</span>
          <span className="offer-book">
            <WhatsAppIcon size={14} /> {ar ? "احجز عبر واتساب" : "Book on WhatsApp"}
          </span>
        </a>
      ))}
    </div>
  );
}

const NOTE = {
  en: "One way, price per vehicle. Ziyarat is not included; it is a separate service with a separate charge. Your booking is confirmed once we approve it.",
  ar: "رحلة في اتجاه واحد، والسعر للسيارة الواحدة. لا يشمل السعر جولات الزيارة، فهي خدمة منفصلة برسوم منفصلة. يُؤكَّد الحجز بعد موافقتنا عليه.",
};

/** Strip at the top of a route page that has an offer. */
export function RouteOfferBanner({ offer, title }: { offer: RouteOffer; title?: string }) {
  return (
    <aside className="offer-banner" aria-label="Special offer">
      <div className="container offer-banner-inner">
        <div>
          <p className="offer-tag">SPECIAL OFFER</p>
          <p className="offer-title">{title ?? `${offer.from} to ${offer.to}`}</p>
          <p className="offer-note">{NOTE.en}</p>
        </div>
        <Prices offer={offer} lang="en" />
      </div>
    </aside>
  );
}

/** All offers, for the homepage. Fares are left out here (owner's request); the route and pricing pages show them. */
export function HomeOffers({ lang = "en" }: { lang?: Lang }) {
  if (!OFFER_ON) return null;
  const ar = lang === "ar";
  return (
    <section className="offer-home" aria-labelledby="offers-heading">
      <div className="container">
        <h2 id="offers-heading">
          {ar ? "تاكسي العمرة والتوصيل الخاص بين جدة ومكة المكرمة والمدينة المنورة" : "Umrah Taxi & Private Transfers Between Jeddah, Makkah & Madinah"}
        </h2>
        <p className="offer-intro">
          {ar
            ? "احجز نقلًا خاصًا للعمرة، مريحًا وبأسعار مناسبة، في أنحاء المملكة العربية السعودية. استمتع بتنقل سهل بسيارة أجرة بين جدة ومكة المكرمة والمدينة المنورة، بما في ذلك الاستقبال من المطار والتوصيل إلى الفنادق. اختر تويوتا كامري أو هيونداي ستاريا لرحلتك."
            : "Book comfortable and affordable private Umrah transport across Saudi Arabia. Enjoy convenient taxi transfers between Jeddah, Makkah and Madinah, including airport pickups and hotel transfers. Choose from our Toyota Camry and Hyundai Staria for your journey."}
        </p>
        <div className="offer-grid">
          {ROUTE_OFFERS.map((o) => (
            <div key={o.slug} className="offer-card">
              <h3>{ar ? `${o.fromAr} ← ${o.toAr}` : `${o.from} → ${o.to}`}</h3>
              <Prices offer={o} lang={lang} showPrice={false} />
              {/* Route pages exist in English only. */}
              {!ar && (
                <Link href={`/routes/${o.slug}/`} className="offer-more">
                  {o.from} to {o.to} taxi details
                </Link>
              )}
            </div>
          ))}
        </div>
        <p className="offer-note">{NOTE[lang]}</p>
      </div>
    </section>
  );
}
