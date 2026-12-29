"use client";

import { useState } from "react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { waUrl } from "@/lib/contact";
import { arPlace, type Lang } from "@/lib/i18n";

type Mode = "transfer" | "daytrip";

const OTHER_PLACE = "Other (write your own)";
const PLACE_OPTIONS = [
  "Jeddah Airport (JED)",
  "Madinah Airport (MED)",
  "Riyadh Airport (RUH)",
  "Dammam Airport (DMM)",
  "Taif Airport (TIF)",
  "AlUla Airport (ULH)",
  "Makkah",
  "Madinah",
  "Jeddah",
  "Riyadh",
  "Dammam",
  "Taif",
  "AlUla",
  "Bahrain (Manama)",
  "Bahrain Airport (BAH)",
  "Doha, Qatar",
  "Dubai",
  "Abu Dhabi",
  "Kuwait",
  OTHER_PLACE,
] as const;

// Vehicle choice instead of a passenger count. [value sent to WhatsApp, Arabic label]
export const VEHICLE_OPTIONS: [string, string][] = [
  ["Toyota Camry (1–4 passengers, luggage 2)", "تويوتا كامري (حتى 4 ركاب، الأمتعة: حقيبتان)"],
  ["Ford Taurus 2026 (1–4 passengers, luggage 2)", "فورد توروس 2026 (حتى 4 ركاب، الأمتعة: حقيبتان)"],
  ["Hyundai Staria (1–7 passengers, luggage 8)", "هيونداي ستاريا (حتى 7 ركاب، الأمتعة: 8 حقائب)"],
  ["GMC Yukon (1–7 passengers, luggage 4)", "جي إم سي يوكن (حتى 7 ركاب، الأمتعة: 4 حقائب)"],
  ["Toyota Hiace (1–11 passengers, luggage 12)", "تويوتا هايس (حتى 11 راكبًا، الأمتعة: 12 حقيبة)"],
  ["Toyota Coaster (1–18 passengers, luggage 20)", "تويوتا كوستر (حتى 18 راكبًا، الأمتعة: 20 حقيبة)"],
];

const CAR_ORDER = ["GMC Yukon", "Ford Taurus 2026", "Hyundai Staria", "Toyota Camry", "Toyota Hiace", "Toyota Coaster"];
const OTHER_VEHICLE = "Other vehicle request";

/** Seats and bags, read from the option text above so there is one source. */
export function vehicleCapacity(option: string): { passengers: number; luggage: number } | null {
  const m = option.match(/1–(\d+) passengers, luggage (\d+)/);
  return m ? { passengers: Number(m[1]), luggage: Number(m[2]) } : null;
}
const CUSTOM_TOUR = "Other / custom tour";
const ZIYARAT_OPTIONS = ["Makkah Ziyarats", "Madinah Ziyarats", "Makkah & Madinah Ziyarats", CUSTOM_TOUR] as const;

// Interface text. Values (place names, tour names) stay English in state; only
// what is shown and what goes into the WhatsApp message changes with language.
const TXT = {
  en: {
    transfer: "Transfer", daytrip: "Ziyarat / Day trip", from: "From", to: "To", date: "Date", pax: "Vehicle type", select: "Select",
    tour: "Ziyarat tour", yourTour: "Your tour / places", yourTourPh: "e.g. Taif, Jabal Thawr",
    pickupPh: "Type pickup location", dropPh: "Type drop-off location", pickupAria: "Pickup location", dropAria: "Drop-off location",
    paxCount: "Passengers", bags: "Luggage bags",
    cta: "Get Quote on WhatsApp", aria: "Quick quote", tripType: "Trip type",
    msgTransfer: "Salam, I need a quote for a private transfer.", msgTrip: "Salam, I need a quote for a day trip / Ziyarat tour.",
    mFrom: "From", mTo: "To", mTour: "Tour", mDate: "Date", mPax: "Vehicle",
    other: "Other (write your own)", customTour: "Other / custom tour",
    dayPickup: "Pickup (hotel / area)", dayPickupPh: "e.g. Makkah hotel or area", mPickup: "Pickup",
    otherVehicle: "Other (write your request)", vehiclePh: "Tell us the vehicle or group size you need", vehicleAria: "Your vehicle request",
    tours: { "Makkah Ziyarats": "Makkah Ziyarats", "Madinah Ziyarats": "Madinah Ziyarats", "Makkah & Madinah Ziyarats": "Makkah & Madinah Ziyarats" } as Record<string, string>,
  },
  ar: {
    transfer: "توصيل", daytrip: "زيارة / رحلة يومية", from: "من", to: "إلى", date: "التاريخ", pax: "نوع السيارة", select: "اختر",
    tour: "جولة الزيارة", yourTour: "جولتك / الأماكن", yourTourPh: "مثال: الطائف، جبل ثور",
    pickupPh: "اكتب موقع الانطلاق", dropPh: "اكتب موقع الوصول", pickupAria: "موقع الانطلاق", dropAria: "موقع الوصول",
    paxCount: "عدد الركاب", bags: "عدد الحقائب",
    cta: "اطلب عرض سعر عبر واتساب", aria: "عرض سعر سريع", tripType: "نوع الرحلة",
    msgTransfer: "السلام عليكم، أحتاج إلى عرض سعر لرحلة توصيل خاصة.", msgTrip: "السلام عليكم، أحتاج إلى عرض سعر لرحلة يومية / جولة زيارة.",
    mFrom: "من", mTo: "إلى", mTour: "الجولة", mDate: "التاريخ", mPax: "السيارة",
    other: "أخرى (اكتب بنفسك)", customTour: "أخرى / جولة مخصصة",
    dayPickup: "موقع الاستقبال (فندق / منطقة)", dayPickupPh: "مثال: فندق أو حي في مكة", mPickup: "الاستقبال",
    otherVehicle: "أخرى (اكتب طلبك)", vehiclePh: "اكتب السيارة أو حجم المجموعة المطلوب", vehicleAria: "طلبك للسيارة",
    tours: { "Makkah Ziyarats": "زيارات مكة المكرمة", "Madinah Ziyarats": "زيارات المدينة المنورة", "Makkah & Madinah Ziyarats": "زيارات مكة المكرمة والمدينة المنورة" } as Record<string, string>,
  },
} as const;

const inputStyle = {
  width: "100%",
  height: "46px",
  boxSizing: "border-box",
  padding: "0 12px",
  fontSize: "15px",
  border: "1px solid #E7E9EE",
  borderRadius: "4px",
  color: "#14141A",
  backgroundColor: "#fff",
} as const;

const labelStyle = { display: "block", fontSize: "13px", fontWeight: 500, color: "#14141A", marginBottom: "6px" } as const;

/**
 * Quick-quote bar for the hero. There is no backend: it builds a WhatsApp
 * message from the fields and opens the chat, which is how quotes are given.
 */
export default function HeroQuote({ inline = false, card = false, lang = "en" }: { inline?: boolean; card?: boolean; lang?: Lang }) {
  const x = TXT[lang];
  // "card" is the two-column hero version (heading, no side margins). On its own it is solid
  // white; together with "inline" it is the see-through glass version.
  const glass = inline;
  const place = (name: string) => (name === OTHER_PLACE ? x.other : lang === "ar" ? arPlace(name) : name);
  const tourLabel = (name: string) => (name === CUSTOM_TOUR ? x.customTour : x.tours[name] ?? name);
  const [mode, setMode] = useState<Mode>("transfer");
  const [fromSel, setFromSel] = useState<string>(PLACE_OPTIONS[0]);
  const [fromCustom, setFromCustom] = useState("");
  const [toSel, setToSel] = useState<string>("Makkah");
  const [toCustom, setToCustom] = useState("");
  const placeValue = (sel: string, custom: string) => (sel === OTHER_PLACE ? custom.trim() || x.other : place(sel));
  const [tour, setTour] = useState<string>(ZIYARAT_OPTIONS[0]);
  const [customTour, setCustomTour] = useState("");
  const [pickup, setPickup] = useState("");
  const [date, setDate] = useState("");
  const [pax, setPax] = useState("");
  const [people, setPeople] = useState("");
  const [bags, setBags] = useState("");
  const [customVehicle, setCustomVehicle] = useState("");

  const message = (() => {
    const lines = [
      mode === "transfer" ? x.msgTransfer : x.msgTrip,
      mode === "transfer" ? `${x.mFrom}: ${placeValue(fromSel, fromCustom)}` : tour && `${x.mTour}: ${tour === CUSTOM_TOUR && customTour.trim() ? customTour.trim() : tourLabel(tour)}`,
      mode === "transfer" ? `${x.mTo}: ${placeValue(toSel, toCustom)}` : pickup.trim() ? `${x.mPickup}: ${pickup.trim()}` : null,
      date ? `${x.mDate}: ${date}` : null,
      pax
        ? `${x.mPax}: ${
            pax === OTHER_VEHICLE
              ? customVehicle.trim() || x.otherVehicle
              : lang === "ar"
                ? VEHICLE_OPTIONS.find(([v]) => v === pax)?.[1] ?? pax
                : pax
          }`
        : null,
      people ? `${x.paxCount}: ${people}` : null,
      bags ? `${x.bags}: ${bags}` : null,
    ];
    return lines.filter(Boolean).join("\n");
  })();

  // Inline (hero) mode: a see-through "glass" card so the photo shows behind it.
  const inp = glass
    ? ({ ...inputStyle, backgroundColor: "rgba(255,255,255,0.14)", color: "#fff", border: "1px solid rgba(255,255,255,0.45)", colorScheme: "dark" } as const)
    : card
    ? ({ ...inputStyle, height: "50px", borderRadius: "8px", border: "1px solid #CBD3DE", fontSize: "15.5px" } as const)
    : inputStyle;
  const lbl = glass ? ({ ...labelStyle, color: "#fff" } as const) : card ? ({ ...labelStyle, fontWeight: 600, color: "#00008B" } as const) : labelStyle;

  const tabStyle = (active: boolean) =>
    ({
      padding: "10px 20px",
      fontSize: "15px",
      fontWeight: 600,
      border: "none",
      borderBottom: active ? `3px solid ${glass ? "#AEB2E6" : "#1E73BE"}` : "3px solid transparent",
      background: "none",
      color: glass ? (active ? "#fff" : "rgba(255,255,255,0.7)") : active ? "#14141A" : "#5B6472",
      cursor: "pointer",
      fontFamily: "inherit",
    }) as const;

  const form = (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            window.open(waUrl(message), "_blank", "noopener,noreferrer");
          }}
          aria-label={x.aria}
          className={glass ? "hero-glass" : undefined}
          style={
            card && !inline
              ? { textAlign: "start", backgroundColor: "#F6F7F9", border: "1px solid #E7E9EE", borderTop: "4px solid #1E73BE", borderRadius: "14px", boxShadow: "0 14px 40px rgba(16,24,64,0.12)", padding: "8px 24px 24px" }
              : inline
              ? { maxWidth: card ? "none" : "920px", margin: card ? "0" : "0 auto 32px", textAlign: "start", backgroundColor: card ? "rgba(20,20,26,0.5)" : "rgba(20,20,26,0.4)", WebkitBackdropFilter: "blur(3px)", backdropFilter: "blur(3px)", border: "1px solid rgba(255,255,255,0.4)", borderRadius: "10px", boxShadow: "0 10px 30px rgba(0,0,0,0.25)", padding: "8px 24px 24px" }
              : { position: "relative", top: "-36px", backgroundColor: "#fff", border: "1px solid #E7E9EE", borderRadius: "10px", boxShadow: "0 10px 30px rgba(15,42,24,0.12)", padding: "8px 24px 24px", marginBottom: "-12px" }
          }
        >
          {card && (
            <div style={{ padding: "18px 0 20px" }}>
              <h2 style={{ fontSize: "26px", fontWeight: 800, letterSpacing: "-0.01em", color: glass ? "#fff" : "#00008B", margin: "0 0 6px" }}>Get Your Fixed Quote</h2>
              <p style={{ fontSize: "15px", color: glass ? "rgba(255,255,255,0.85)" : "#5B6472", margin: 0 }}>Choose your trip and we reply on WhatsApp with the agreed fare.</p>
              <div aria-hidden="true" style={{ width: "56px", height: "3px", borderRadius: "3px", background: "linear-gradient(90deg,#AEB2E6,#1E73BE)", margin: "14px 0 0" }} />
            </div>
          )}
          {!card && (
          <div role="tablist" aria-label={x.tripType} style={{ display: "flex", gap: "4px", borderBottom: glass ? "1px solid rgba(255,255,255,0.35)" : "1px solid #E7E9EE", marginBottom: "20px" }}>
            <button type="button" role="tab" aria-selected={mode === "transfer"} onClick={() => setMode("transfer")} style={tabStyle(mode === "transfer")}>
              {x.transfer}
            </button>
            <button type="button" role="tab" aria-selected={mode === "daytrip"} onClick={() => setMode("daytrip")} style={tabStyle(mode === "daytrip")}>
              {x.daytrip}
            </button>
          </div>
          )}

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))", gap: "14px", alignItems: "end" }}>
            {mode === "transfer" ? (
              <div>
                <label htmlFor="hq-from" style={lbl}>{x.from}</label>
                <select id="hq-from" value={fromSel} onChange={(e) => setFromSel(e.target.value)} style={inp}>
                  {PLACE_OPTIONS.map((o) => (
                    <option key={o} value={o}>
                      {place(o)}
                    </option>
                  ))}
                </select>
                {fromSel === OTHER_PLACE && (
                  <input aria-label={x.pickupAria} value={fromCustom} onChange={(e) => setFromCustom(e.target.value)} placeholder={x.pickupPh} style={{ ...inp, marginTop: "8px" }} maxLength={80} />
                )}
              </div>
            ) : (
              <div>
                <label htmlFor="hq-tour" style={lbl}>{x.tour}</label>
                <select id="hq-tour" value={tour} onChange={(e) => setTour(e.target.value)} style={inp}>
                  {ZIYARAT_OPTIONS.map((o) => (
                    <option key={o} value={o}>
                      {tourLabel(o)}
                    </option>
                  ))}
                </select>
              </div>
            )}
            {mode === "daytrip" && tour === CUSTOM_TOUR && (
              <div>
                <label htmlFor="hq-custom" style={lbl}>{x.yourTour}</label>
                <input id="hq-custom" value={customTour} onChange={(e) => setCustomTour(e.target.value)} placeholder={x.yourTourPh} style={inp} maxLength={120} />
              </div>
            )}
            {mode === "daytrip" && (
              <div>
                <label htmlFor="hq-pickup" style={lbl}>{x.dayPickup}</label>
                <input id="hq-pickup" value={pickup} onChange={(e) => setPickup(e.target.value)} placeholder={x.dayPickupPh} style={inp} maxLength={100} />
              </div>
            )}
            {mode === "transfer" && (
              <div>
                <label htmlFor="hq-to" style={lbl}>{x.to}</label>
                <select id="hq-to" value={toSel} onChange={(e) => setToSel(e.target.value)} style={inp}>
                  {PLACE_OPTIONS.map((o) => (
                    <option key={o} value={o}>
                      {place(o)}
                    </option>
                  ))}
                </select>
                {toSel === OTHER_PLACE && (
                  <input aria-label={x.dropAria} value={toCustom} onChange={(e) => setToCustom(e.target.value)} placeholder={x.dropPh} style={{ ...inp, marginTop: "8px" }} maxLength={80} />
                )}
              </div>
            )}
            <div style={card ? { gridColumn: "1 / -1" } : undefined}>
              <label htmlFor="hq-date" style={lbl}>{x.date}</label>
              <input id="hq-date" className="hq-date" type="date" value={date} onChange={(e) => setDate(e.target.value)} style={inp} />
            </div>
            {card ? (
            <div style={{ gridColumn: "1 / -1" }}>
              <span id="hq-car-label" style={lbl}>{x.pax}</span>
              <div role="group" aria-labelledby="hq-car-label" className="hq-cars">
                {CAR_ORDER.map((name) => {
                  const opt = VEHICLE_OPTIONS.find(([v]) => v.startsWith(name));
                  if (!opt) return null;
                  const seats = (opt[0].match(/1–(\d+) passengers/) || [])[1];
                  const on = pax === opt[0];
                  return (
                    <button key={name} type="button" aria-pressed={on} onClick={() => setPax(on ? "" : opt[0])} className={"hq-car" + (on ? " hq-car-on" : "")}>
                      <strong>{name}</strong>
                      {seats && <span>Up to {seats} passengers</span>}
                    </button>
                  );
                })}
                <button type="button" aria-pressed={pax === OTHER_VEHICLE} onClick={() => setPax(pax === OTHER_VEHICLE ? "" : OTHER_VEHICLE)} className={"hq-car" + (pax === OTHER_VEHICLE ? " hq-car-on" : "")}>
                  <strong>{lang === "en" ? "Other vehicle" : x.otherVehicle}</strong>
                </button>
              </div>
              {pax === OTHER_VEHICLE && (
                <input aria-label={x.vehicleAria} value={customVehicle} onChange={(e) => setCustomVehicle(e.target.value)} placeholder={x.vehiclePh} style={{ ...inp, marginTop: "8px" }} maxLength={120} />
              )}
            </div>
            ) : (
            <div>
              <label htmlFor="hq-pax" style={lbl}>{x.pax}</label>
              <select id="hq-pax" value={pax} onChange={(e) => setPax(e.target.value)} style={inp}>
                <option value="">{x.select}</option>
                {VEHICLE_OPTIONS.map(([v, ar]) => (
                  <option key={v} value={v}>
                    {lang === "ar" ? ar : v}
                  </option>
                ))}
                <option value={OTHER_VEHICLE}>{x.otherVehicle}</option>
              </select>
              {pax === OTHER_VEHICLE && (
                <input
                  aria-label={x.vehicleAria}
                  value={customVehicle}
                  onChange={(e) => setCustomVehicle(e.target.value)}
                  placeholder={x.vehiclePh}
                  style={{ ...inp, marginTop: "8px" }}
                  maxLength={120}
                />
              )}
            </div>
            )}
            <div>
              <label htmlFor="hq-people" style={lbl}>{x.paxCount}</label>
              <input id="hq-people" type="number" inputMode="numeric" min={1} max={999} value={people} onChange={(e) => setPeople(e.target.value)} style={inp} />
            </div>
            <div>
              <label htmlFor="hq-bags" style={lbl}>{x.bags}</label>
              <input id="hq-bags" type="number" inputMode="numeric" min={0} max={999} value={bags} onChange={(e) => setBags(e.target.value)} style={inp} />
            </div>
            <button type="submit" className={card && !inline ? "btn-gold-solid" : inline ? "btn-gold" : "btn-whatsapp"} style={{ justifyContent: "center", height: "46px", padding: "0 20px", fontSize: "15px", ...(inline || card ? { gridColumn: "1 / -1", justifySelf: card ? "stretch" : "center", minWidth: "min(320px, 100%)", marginTop: "6px", ...(card ? { height: "54px", fontSize: "16.5px", fontWeight: 700, borderRadius: "10px" } : {}) } : {}) }}>
              <WhatsAppIcon size={18} /> {x.cta}
            </button>
            {card && (
              <p style={{ gridColumn: "1 / -1", margin: "2px 0 0", textAlign: "center", fontSize: "13px", color: "#5B6472" }}>
                Fixed fare agreed on WhatsApp before you confirm.
              </p>
            )}
          </div>
        </form>
  );

  if (inline || card) return form;

  return (
    <section style={{ backgroundColor: "#F6F7F9", padding: "0 0 8px" }}>
      <div className="container">{form}</div>
    </section>
  );
}
