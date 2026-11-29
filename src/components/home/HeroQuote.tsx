"use client";

import { useState } from "react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { waUrl } from "@/lib/contact";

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
  OTHER_PLACE,
] as const;

const CUSTOM_TOUR = "Other / custom tour";
const ZIYARAT_OPTIONS = ["Makkah Ziyarats", "Madinah Ziyarats", "Makkah & Madinah Ziyarats", CUSTOM_TOUR] as const;

const inputStyle = {
  width: "100%",
  padding: "11px 12px",
  fontSize: "15px",
  border: "1px solid #E3E8EE",
  borderRadius: "4px",
  color: "#202A35",
  backgroundColor: "#fff",
} as const;

const labelStyle = { display: "block", fontSize: "13px", fontWeight: 500, color: "#202A35", marginBottom: "6px" } as const;

/**
 * Quick-quote bar for the hero. There is no backend: it builds a WhatsApp
 * message from the fields and opens the chat, which is how quotes are given.
 */
export default function HeroQuote({ inline = false }: { inline?: boolean }) {
  const [mode, setMode] = useState<Mode>("transfer");
  const [fromSel, setFromSel] = useState<string>(PLACE_OPTIONS[0]);
  const [fromCustom, setFromCustom] = useState("");
  const [toSel, setToSel] = useState<string>("Makkah");
  const [toCustom, setToCustom] = useState("");
  const placeValue = (sel: string, custom: string) => (sel === OTHER_PLACE ? custom.trim() || OTHER_PLACE : sel);
  const [tour, setTour] = useState<string>(ZIYARAT_OPTIONS[0]);
  const [customTour, setCustomTour] = useState("");
  const [date, setDate] = useState("");
  const [pax, setPax] = useState("");

  const message = (() => {
    const lines = [
      mode === "transfer" ? "Salam, I need a quote for a private transfer." : "Salam, I need a quote for a day trip / Ziyarat tour.",
      mode === "transfer" ? `From: ${placeValue(fromSel, fromCustom)}` : tour && `Tour: ${tour === CUSTOM_TOUR && customTour.trim() ? customTour.trim() : tour}`,
      mode === "transfer" ? `To: ${placeValue(toSel, toCustom)}` : null,
      date ? `Date: ${date}` : null,
      pax ? `Passengers: ${pax}` : null,
    ];
    return lines.filter(Boolean).join("\n");
  })();

  // Inline (hero) mode: a see-through "glass" card so the photo shows behind it.
  const inp = inline
    ? ({ ...inputStyle, backgroundColor: "rgba(255,255,255,0.14)", color: "#fff", border: "1px solid rgba(255,255,255,0.45)", colorScheme: "dark" } as const)
    : inputStyle;
  const lbl = inline ? ({ ...labelStyle, color: "#fff" } as const) : labelStyle;

  const tabStyle = (active: boolean) =>
    ({
      padding: "10px 20px",
      fontSize: "15px",
      fontWeight: 600,
      border: "none",
      borderBottom: active ? `3px solid ${inline ? "#E2C275" : "#8F6F25"}` : "3px solid transparent",
      background: "none",
      color: inline ? (active ? "#fff" : "rgba(255,255,255,0.7)") : active ? "#202A35" : "#5B6577",
      cursor: "pointer",
      fontFamily: "inherit",
    }) as const;

  const form = (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            window.open(waUrl(message), "_blank", "noopener,noreferrer");
          }}
          aria-label="Quick quote"
          className={inline ? "hero-glass" : undefined}
          style={
            inline
              ? { maxWidth: "920px", margin: "0 auto 32px", textAlign: "left", backgroundColor: "rgba(8,13,26,0.4)", WebkitBackdropFilter: "blur(3px)", backdropFilter: "blur(3px)", border: "1px solid rgba(255,255,255,0.4)", borderRadius: "10px", boxShadow: "0 10px 30px rgba(0,0,0,0.25)", padding: "8px 24px 24px" }
              : { position: "relative", top: "-36px", backgroundColor: "#fff", border: "1px solid #E3E8EE", borderRadius: "10px", boxShadow: "0 10px 30px rgba(15,42,24,0.12)", padding: "8px 24px 24px", marginBottom: "-12px" }
          }
        >
          <div role="tablist" aria-label="Trip type" style={{ display: "flex", gap: "4px", borderBottom: inline ? "1px solid rgba(255,255,255,0.35)" : "1px solid #E3E8EE", marginBottom: "20px" }}>
            <button type="button" role="tab" aria-selected={mode === "transfer"} onClick={() => setMode("transfer")} style={tabStyle(mode === "transfer")}>
              Transfer
            </button>
            <button type="button" role="tab" aria-selected={mode === "daytrip"} onClick={() => setMode("daytrip")} style={tabStyle(mode === "daytrip")}>
              Ziyarat / Day trip
            </button>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))", gap: "14px", alignItems: "end" }}>
            {mode === "transfer" ? (
              <div>
                <label htmlFor="hq-from" style={lbl}>From</label>
                <select id="hq-from" value={fromSel} onChange={(e) => setFromSel(e.target.value)} style={inp}>
                  {PLACE_OPTIONS.map((o) => (
                    <option key={o} value={o}>
                      {o}
                    </option>
                  ))}
                </select>
                {fromSel === OTHER_PLACE && (
                  <input aria-label="Pickup location" value={fromCustom} onChange={(e) => setFromCustom(e.target.value)} placeholder="Type pickup location" style={{ ...inp, marginTop: "8px" }} maxLength={80} />
                )}
              </div>
            ) : (
              <div>
                <label htmlFor="hq-tour" style={lbl}>Ziyarat tour</label>
                <select id="hq-tour" value={tour} onChange={(e) => setTour(e.target.value)} style={inp}>
                  {ZIYARAT_OPTIONS.map((o) => (
                    <option key={o} value={o}>
                      {o}
                    </option>
                  ))}
                </select>
              </div>
            )}
            {mode === "daytrip" && tour === CUSTOM_TOUR && (
              <div>
                <label htmlFor="hq-custom" style={lbl}>Your tour / places</label>
                <input id="hq-custom" value={customTour} onChange={(e) => setCustomTour(e.target.value)} placeholder="e.g. Taif, Jabal Thawr" style={inp} maxLength={120} />
              </div>
            )}
            {mode === "transfer" && (
              <div>
                <label htmlFor="hq-to" style={lbl}>To</label>
                <select id="hq-to" value={toSel} onChange={(e) => setToSel(e.target.value)} style={inp}>
                  {PLACE_OPTIONS.map((o) => (
                    <option key={o} value={o}>
                      {o}
                    </option>
                  ))}
                </select>
                {toSel === OTHER_PLACE && (
                  <input aria-label="Drop-off location" value={toCustom} onChange={(e) => setToCustom(e.target.value)} placeholder="Type drop-off location" style={{ ...inp, marginTop: "8px" }} maxLength={80} />
                )}
              </div>
            )}
            <div>
              <label htmlFor="hq-date" style={lbl}>Date</label>
              <input id="hq-date" type="date" value={date} onChange={(e) => setDate(e.target.value)} style={inp} />
            </div>
            <div>
              <label htmlFor="hq-pax" style={lbl}>Passengers</label>
              <select id="hq-pax" value={pax} onChange={(e) => setPax(e.target.value)} style={inp}>
                <option value="">Select</option>
                <option>1 – 4</option>
                <option>5 – 7</option>
                <option>8 – 11</option>
                <option>12 – 17</option>
                <option>17+</option>
              </select>
            </div>
            <button type="submit" className={inline ? "btn-gold" : "btn-whatsapp"} style={{ justifyContent: "center", height: "46px", padding: "0 20px", fontSize: "15px", ...(inline ? { gridColumn: "1 / -1", justifySelf: "center", minWidth: "min(320px, 100%)", marginTop: "6px" } : {}) }}>
              <WhatsAppIcon size={18} /> Get Quote on WhatsApp
            </button>
          </div>
        </form>
  );

  if (inline) return form;

  return (
    <section style={{ backgroundColor: "#F3F5F8", padding: "0 0 8px" }}>
      <div className="container">{form}</div>
    </section>
  );
}
