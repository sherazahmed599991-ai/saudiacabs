import Link from "next/link";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { waUrl } from "@/lib/contact";
import { OFFER_ON, OFFER_VEHICLES, ROUTE_OFFERS, type RouteOffer } from "@/lib/offers";

type Lang = "en" | "ar";
type Vehicle = (typeof OFFER_VEHICLES)[number];

function message(o: RouteOffer, v: Vehicle, lang: Lang) {
  return lang === "ar"
    ? `السلام عليكم، أريد عرض الرحلة من ${o.fromAr} إلى ${o.toAr} بسيارة ${v.nameAr} بسعر ${v.sar} ر.س.`
    : `Salam, I would like the offer: ${o.from} to ${o.to}, ${v.name}, SAR ${v.sar}.`;
}

function Prices({ offer, lang }: { offer: RouteOffer; lang: Lang }) {
  const ar = lang === "ar";
  return (
    <div className="offer-prices">
      {OFFER_VEHICLES.map((v) => (
        <a key={v.name} className="offer-price" href={waUrl(message(offer, v, lang))} target="_blank" rel="noopener noreferrer">
          <span className="offer-vehicle">{ar ? v.nameAr : v.name}</span>
          <strong>{ar ? `${v.sar} ر.س` : `SAR ${v.sar}`}</strong>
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
  en: "One way, price per vehicle. Your booking is confirmed once we approve it.",
  ar: "رحلة باتجاه واحد، والسعر للسيارة. يتأكد الحجز بعد موافقتنا عليه.",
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

/** All offers, for the homepage. */
export function HomeOffers({ lang = "en" }: { lang?: Lang }) {
  if (!OFFER_ON) return null;
  const ar = lang === "ar";
  return (
    <section className="offer-home" aria-labelledby="offers-heading">
      <div className="container">
        <h2 id="offers-heading">
          {ar ? "عروض خاصة للتنقل إلى المدينة المنورة – سيارات خاصة من المدينة وإليها" : "Umrah Taxi & Private Transfers Between Jeddah, Makkah & Madinah"}
        </h2>
        <p className="offer-intro">
          {ar
            ? "استمتع بتنقل خاص مريح وموثوق وبأسعار مناسبة بين المدينة المنورة وجدة ومكة المكرمة ووجهات في أنحاء المملكة. احجز سيارتك الخاصة تويوتا كامري أو هيونداي ستاريا اليوم."
            : "Book comfortable and affordable private Umrah transport across Saudi Arabia. Enjoy convenient taxi transfers between Jeddah, Makkah and Madinah, including airport pickups, hotel transfers and Ziyarat trips. Choose from our Toyota Camry and Hyundai Staria for your journey."}
        </p>
        <div className="offer-grid">
          {ROUTE_OFFERS.map((o) => (
            <div key={o.slug} className="offer-card">
              <h3>{ar ? `${o.fromAr} ← ${o.toAr}` : `${o.from} → ${o.to}`}</h3>
              <Prices offer={o} lang={lang} />
              {/* Route pages exist in English only. */}
              {!ar && (
                <Link href={`/routes/${o.slug}/`} className="offer-more">
                  Route details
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
