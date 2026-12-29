"use client";

import { PHOTO_SRCS } from "@/lib/vehicle-photo";
import { startTransition, useActionState, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Plane, Route, UserRound, Users, Luggage, Sparkles } from "lucide-react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { submitBookingRequest, type BookingFormState } from "@/app/actions";
import { VEHICLE_OPTIONS } from "@/components/home/HeroQuote";
import { fleet, getVehicleByName } from "@/lib/fleet";
import { waUrl } from "@/lib/contact";
import { formatDate, todayInRiyadh } from "@/lib/format";
import s from "./booking.module.css";

const SERVICES = [
  { value: "Airport Transfer", Icon: Plane, from: "e.g. Riyadh Airport (RUH), Terminal 1", to: "e.g. hotel name or area" },
  { value: "Intercity Transfer", Icon: Route, from: "e.g. Riyadh", to: "e.g. Doha, Bahrain, Kuwait, Dubai or Makkah" },
  { value: "Private Chauffeur", Icon: UserRound, from: "e.g. hotel or office address", to: "Areas to visit, or number of hours" },
  { value: "Group Transport", Icon: Users, from: "e.g. Jeddah Airport", to: "e.g. Makkah hotel" },
];

const RECOMMEND = "Recommend a vehicle";
const PLACES = [
  "Riyadh Airport (RUH)", "Jeddah Airport (JED)", "Madinah Airport (MED)", "Dammam Airport (DMM)", "Taif Airport (TIF)", "AlUla Airport (ULH)",
  "Riyadh", "Jeddah", "Makkah", "Madinah", "Dammam", "Taif", "AlUla", "Abha", "Tabuk", "Doha, Qatar", "Bahrain", "Dubai", "Abu Dhabi", "Kuwait",
];

const initial: BookingFormState = { status: "idle", message: "" };

/** The value saved with the booking: the same wording the other forms use. */
const savedVehicle = (name: string) => VEHICLE_OPTIONS.find(([v]) => v.startsWith(name))?.[0] ?? name;

export default function BookingExperience() {
  const [state, formAction, pending] = useActionState(submitBookingRequest, initial);
  const [service, setService] = useState(SERVICES[0].value);
  const [vehicle, setVehicle] = useState(RECOMMEND);
  // /book-online/?vehicle=Toyota%20Hiace preselects it (checked against the fleet list).
  // Read after the page loads, so the form is part of the server-rendered page and does not
  // pop in later and push the content below it down.
  useEffect(() => {
    const preset = getVehicleByName(new URLSearchParams(window.location.search).get("vehicle") ?? "")?.name;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (preset) setVehicle(preset);
  }, []);
  const [f, setF] = useState({ pickup: "", destination: "", date: "", time: "", passengers: "", luggage: "", flight: "", name: "", phone: "", email: "", notes: "" });
  const set = (key: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setF((old) => ({ ...old, [key]: e.target.value }));

  const current = SERVICES.find((x) => x.value === service)!;
  const needsDestination = service !== "Private Chauffeur";
  const flight = service === "Airport Transfer" ? f.flight.trim() : "";

  const summary: [string, string][] = [
    ["Service", service],
    ["Pickup", f.pickup],
    ["Destination", f.destination],
    ["Date", f.date ? formatDate(f.date) : ""],
    ["Time", f.time],
    ["Passengers", f.passengers],
    ["Luggage", f.luggage],
    ["Vehicle", vehicle === RECOMMEND ? "Please recommend" : vehicle],
    ...(flight ? ([["Flight", flight]] as [string, string][]) : []),
  ];

  const serviceType = `${service}: ${f.pickup}${f.destination ? ` to ${f.destination}` : ""}`;
  const details = [
    `Pickup: ${f.pickup}`,
    f.destination && `Destination: ${f.destination}`,
    f.time && `Pickup time: ${f.time} (Saudi time)`,
    flight && `Flight: ${flight}`,
    f.notes.trim(),
  ]
    .filter(Boolean)
    .join("\n");

  const whatsappText = [
    "Salam, I would like a quote.",
    ...summary.filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`),
    f.name && `Name: ${f.name}`,
    f.notes.trim() && `Notes: ${f.notes.trim()}`,
  ]
    .filter(Boolean)
    .join("\n");

  function submit(e: React.FormEvent<HTMLFormElement>) {
    // Submitted by hand so React does not reset the form if the server rejects it.
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    startTransition(() => formAction(data));
  }

  if (state.status === "success") {
    return (
      <section className={s.wrap}>
        <div className="container">
          <div className={`${s.card} ${s.done}`} role="status">
            <span className={s.pending}>Not confirmed yet</span>
            <h2>We&apos;ve received your request</h2>
            <p>
              Thank you, {f.name}. We will contact you on WhatsApp with your quote. Your booking is confirmed only after we confirm the
              vehicle and price with you.
            </p>
            <dl>
              {summary.filter(([, v]) => v).map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
            <div className={s.actions}>
              <a href={waUrl(whatsappText)} target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
                <WhatsAppIcon size={17} /> Send on WhatsApp for a faster reply
              </a>
              <Link href="/" className="btn-outline">Back to home</Link>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className={s.wrap}>
      <div className="container">
        <form onSubmit={submit} className={s.layout}>
          <input type="hidden" name="lang" value="en" />
          <input type="hidden" name="serviceType" value={serviceType} />
          <input type="hidden" name="passengers" value={vehicle === RECOMMEND ? RECOMMEND : savedVehicle(vehicle)} />
          <input type="hidden" name="message" value={details} />
          <div aria-hidden="true" style={{ position: "absolute", left: "-10000px", width: 1, height: 1, overflow: "hidden" }}>
            <label htmlFor="website">Leave this field empty</label>
            <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
          </div>

          <div style={{ minWidth: 0 }}>
            <div className={s.card} role="radiogroup" aria-labelledby="step-service">
              <h2 id="step-service" className={s.legend}><span className={s.step}>1</span> Choose your service</h2>
              <div className={s.services}>
                {SERVICES.map(({ value, Icon }) => (
                  <label key={value} className={`${s.choice} ${s.service}`}>
                    <input type="radio" name="serviceChoice" checked={service === value} onChange={() => setService(value)} />
                    <Icon size={24} aria-hidden="true" />
                    {value}
                  </label>
                ))}
              </div>
            </div>

            <div className={s.card}>
              <h2 className={s.legend}><span className={s.step}>2</span> Trip details</h2>
              <datalist id="places">
                {PLACES.map((p) => (
                  <option key={p} value={p} />
                ))}
              </datalist>
              <div className={s.grid2}>
                <div className={s.full}>
                  <label className={s.label} htmlFor="pickup">Pickup</label>
                  <input id="pickup" className={s.input} list="places" required maxLength={80} placeholder={current.from} value={f.pickup} onChange={set("pickup")} />
                </div>
                <div className={s.full}>
                  <label className={s.label} htmlFor="destination">Destination {!needsDestination && <em>(optional)</em>}</label>
                  <input id="destination" className={s.input} list="places" required={needsDestination} maxLength={80} placeholder={current.to} value={f.destination} onChange={set("destination")} />
                </div>
                <div>
                  <label className={s.label} htmlFor="travelDate">Date</label>
                  <input id="travelDate" name="travelDate" type="date" className={s.input} required min={todayInRiyadh()} value={f.date} onChange={set("date")} />
                </div>
                <div>
                  <label className={s.label} htmlFor="time">Pickup time</label>
                  <input id="time" type="time" className={s.input} required value={f.time} onChange={set("time")} />
                </div>
                <div>
                  <label className={s.label} htmlFor="passengerCount">Passengers</label>
                  <input id="passengerCount" name="passengerCount" type="number" inputMode="numeric" min={1} max={999} required className={s.input} value={f.passengers} onChange={set("passengers")} />
                </div>
                <div>
                  <label className={s.label} htmlFor="luggageCount">Luggage bags</label>
                  <input id="luggageCount" name="luggageCount" type="number" inputMode="numeric" min={0} max={999} required className={s.input} value={f.luggage} onChange={set("luggage")} />
                </div>
                {service === "Airport Transfer" && (
                  <div className={s.full}>
                    <label className={s.label} htmlFor="flight">Flight number <em>(optional)</em></label>
                    <input id="flight" className={s.input} maxLength={20} placeholder="e.g. SV 123" value={f.flight} onChange={set("flight")} />
                  </div>
                )}
              </div>
            </div>

            <div className={s.card} role="radiogroup" aria-labelledby="step-vehicle">
              <h2 id="step-vehicle" className={s.legend}><span className={s.step}>3</span> Choose a vehicle</h2>
              <div className={s.vehicles}>
                <label className={`${s.choice} ${s.recommend}`}>
                  <input type="radio" name="vehicleChoice" checked={vehicle === RECOMMEND} onChange={() => setVehicle(RECOMMEND)} />
                  <Sparkles size={26} aria-hidden="true" />
                  Recommend one for me
                  <small>We&apos;ll suggest the best fit</small>
                </label>
                {fleet.map((v) => {
                  const tooSmall = Number(f.passengers) > v.seats || Number(f.luggage) > v.luggage;
                  return (
                    <label key={v.slug} className={s.choice}>
                      <input type="radio" name="vehicleChoice" checked={vehicle === v.name} onChange={() => setVehicle(v.name)} />
                      <span className={s.photo}>
                        <Image src={v.src} alt={v.name} fill sizes="(max-width: 640px) 50vw, 260px" style={{ objectFit: PHOTO_SRCS.includes(v.src) ? "contain" : "cover" }} />
                      </span>
                      <span className={s.vehicleBody}>
                        <span className={s.vehicleName}>{v.name}</span>
                        <span className={s.specs}>
                          <span><Users size={14} aria-hidden="true" /> {v.seats} <span className="sr-only">passengers</span></span>
                          <span><Luggage size={14} aria-hidden="true" /> {v.luggage} <span className="sr-only">bags</span></span>
                        </span>
                        {tooSmall && <span className={s.tooSmall}>Too small for your group</span>}
                      </span>
                    </label>
                  );
                })}
              </div>
              <p style={{ margin: "12px 0 0", fontSize: "13px" }}>Vehicles are subject to availability. We confirm yours with the quote.</p>
            </div>

            <div className={s.card}>
              <h2 className={s.legend}><span className={s.step}>4</span> Your contact details</h2>
              <div className={s.grid2}>
                <div className={s.phoneFull}>
                  <label className={s.label} htmlFor="fullName">Full name</label>
                  <input id="fullName" name="fullName" className={s.input} autoComplete="name" required maxLength={100} value={f.name} onChange={set("name")} />
                </div>
                <div className={s.phoneFull}>
                  <label className={s.label} htmlFor="phone">Phone / WhatsApp</label>
                  <input id="phone" name="phone" type="tel" className={s.input} autoComplete="tel" required maxLength={25} placeholder="+966 5x xxx xxxx" value={f.phone} onChange={set("phone")} />
                </div>
                <div className={s.full}>
                  <label className={s.label} htmlFor="email">Email <em>(optional)</em></label>
                  <input id="email" name="email" type="email" className={s.input} autoComplete="email" maxLength={254} value={f.email} onChange={set("email")} />
                </div>
                <div className={s.full}>
                  <label className={s.label} htmlFor="notes">Special requests <em>(optional)</em></label>
                  <textarea id="notes" className={s.input} rows={3} maxLength={1200} placeholder="Child seat, extra stops, return trip..." value={f.notes} onChange={set("notes")} />
                </div>
              </div>
            </div>
          </div>

          <aside className={s.summary} aria-label="Booking summary">
            <h2 className={s.summaryTitle}>Your booking summary</h2>
            <dl>
              {summary.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v || "—"}</dd>
                </div>
              ))}
            </dl>
            {state.status === "error" && <p role="alert" className={s.error}>{state.message}</p>}
            <button type="submit" disabled={pending} className={`btn-gold-solid ${s.cta}`}>
              {pending ? "Sending..." : "GET MY BEST QUOTE"}
            </button>
            <button type="button" className={s.whatsapp} onClick={() => window.open(waUrl(whatsappText), "_blank", "noopener,noreferrer")}>
              <WhatsAppIcon size={16} /> Or send on WhatsApp
            </button>
            <p className={s.fine}>
              This is a request, not a confirmed booking. No online payment. By sending it you agree to our{" "}
              <Link href="/privacy-policy/">Privacy Policy</Link> and <Link href="/terms-conditions/">Terms</Link>.
            </p>
          </aside>
        </form>
      </div>
    </section>
  );
}
