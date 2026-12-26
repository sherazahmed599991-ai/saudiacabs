"use client";

import { startTransition, useActionState, useState } from "react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { submitBookingRequest, type BookingFormState } from "@/app/actions";
import { VEHICLE_OPTIONS } from "@/components/home/HeroQuote";
import { waUrl } from "@/lib/contact";
import { formatDate, todayInRiyadh } from "@/lib/format";

// English homepage booking card. It sends through the same server action as
// /book-online/ (submitBookingRequest), so validation, saving to Admin Leads and the
// alert emails are all the existing ones. Nothing about the booking system is new.

const RECOMMEND = "Recommend a vehicle";
const PLACES = [
  "Riyadh Airport (RUH)", "Jeddah Airport (JED)", "Madinah Airport (MED)", "Dammam Airport (DMM)", "Taif Airport (TIF)", "AlUla Airport (ULH)",
  "Riyadh", "Jeddah", "Makkah", "Madinah", "Dammam", "Taif", "AlUla", "Abha", "Tabuk", "Doha, Qatar", "Bahrain", "Dubai", "Abu Dhabi", "Kuwait",
];
const VEHICLES = ["Toyota Camry", "Ford Taurus 2026", "Hyundai Staria", "GMC Yukon", "Toyota Hiace", "Toyota Coaster"];
const savedVehicle = (name: string) => VEHICLE_OPTIONS.find(([v]) => v.startsWith(name))?.[0] ?? name;

const initial: BookingFormState = { status: "idle", message: "" };
const blank = { pickup: "", drop: "", date: "", passengers: "", luggage: "", vehicle: RECOMMEND, name: "", phone: "" };

export default function HeroBooking() {
  const [state, formAction, pending] = useActionState(submitBookingRequest, initial);
  const [f, setF] = useState(blank);
  const set = (key: keyof typeof blank) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setF((old) => ({ ...old, [key]: e.target.value }));
  const today = todayInRiyadh();

  const serviceType = `${f.pickup.toLowerCase().includes("airport") || f.drop.toLowerCase().includes("airport") ? "Airport Transfer" : "Private Transfer"}: ${f.pickup} to ${f.drop}`;
  const details = [
    `Pickup: ${f.pickup}`,
    `Destination: ${f.drop}`,
    "Sent from the homepage booking form",
  ]
    .filter(Boolean)
    .join("\n");

  const whatsappText = [
    "Salam, I would like a quote.",
    f.pickup && `Pickup: ${f.pickup}`,
    f.drop && `Destination: ${f.drop}`,
    f.date && `Date: ${formatDate(f.date)}`,
    f.passengers && `Passengers: ${f.passengers}`,
    f.luggage && `Luggage: ${f.luggage}`,
    f.vehicle !== RECOMMEND && `Vehicle: ${f.vehicle}`,
    f.name && `Name: ${f.name}`,
  ]
    .filter(Boolean)
    .join("\n");

  function submit(e: React.FormEvent<HTMLFormElement>) {
    // Submitted by hand so React does not reset the form if the server rejects it.
    e.preventDefault();
    startTransition(() => formAction(new FormData(e.currentTarget)));
  }

  if (state.status === "success") {
    return (
      <div className="hb-card hb-done" role="status">
        <span className="hb-pill">Not confirmed yet</span>
        <h2>We&apos;ve received your request</h2>
        <p>
          Thank you{f.name ? `, ${f.name}` : ""}. We will contact you on WhatsApp with your quotation. A booking is confirmed only after we
          confirm the vehicle and price with you.
        </p>
        <a href={waUrl(whatsappText)} target="_blank" rel="noopener noreferrer" className="btn-whatsapp" style={{ justifyContent: "center" }}>
          <WhatsAppIcon size={17} /> Send on WhatsApp for a faster reply
        </a>
        <button type="button" className="hb-link" onClick={() => setF(blank)}>Make another request</button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="hb-card" aria-label="Book your ride">
      <input type="hidden" name="lang" value="en" />
      <input type="hidden" name="serviceType" value={serviceType} />
      <input type="hidden" name="passengers" value={f.vehicle === RECOMMEND ? RECOMMEND : savedVehicle(f.vehicle)} />
      <input type="hidden" name="message" value={details} />
      <input type="hidden" name="travelDate" value={f.date} />
      <div aria-hidden="true" style={{ position: "absolute", left: "-10000px", width: 1, height: 1, overflow: "hidden" }}>
        <label htmlFor="hb-website">Leave this field empty</label>
        <input id="hb-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <h2 className="hb-title">Book Your Ride</h2>
      <p className="hb-sub">Enter your journey details to receive a quotation.</p>

      <datalist id="hb-places">
        {PLACES.map((p) => (
          <option key={p} value={p} />
        ))}
      </datalist>

      <div className="hb-grid">
        <div>
          <label htmlFor="hb-pickup">Pickup Location</label>
          <input id="hb-pickup" list="hb-places" required maxLength={80} autoComplete="off" placeholder="Type or choose a place" value={f.pickup} onChange={set("pickup")} />
        </div>
        <div>
          <label htmlFor="hb-drop">Drop-off Location</label>
          <input id="hb-drop" list="hb-places" required maxLength={80} autoComplete="off" placeholder="Type or choose a place" value={f.drop} onChange={set("drop")} />
        </div>
        <div>
          <label htmlFor="hb-date">Travel Date</label>
          <input id="hb-date" type="date" className="hb-date" required min={today} value={f.date} onChange={set("date")} />
        </div>
        <div>
          <label htmlFor="hb-vehicle">Vehicle <em>(optional)</em></label>
          <select id="hb-vehicle" value={f.vehicle} onChange={set("vehicle")}>
            <option value={RECOMMEND}>No preference</option>
            {VEHICLES.map((v) => (
              <option key={v} value={v}>{v}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="hb-pax">Passengers</label>
          <select id="hb-pax" name="passengerCount" required value={f.passengers} onChange={set("passengers")}>
            <option value="" disabled>Select</option>
            {Array.from({ length: 18 }, (_, i) => i + 1).map((n) => (
              <option key={n} value={n}>{n}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="hb-bags">Luggage Bags</label>
          <select id="hb-bags" name="luggageCount" required value={f.luggage} onChange={set("luggage")}>
            <option value="" disabled>Select</option>
            {Array.from({ length: 21 }, (_, i) => i).map((n) => (
              <option key={n} value={n}>{n}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="hb-name">Your Name</label>
          <input id="hb-name" name="fullName" autoComplete="name" required maxLength={100} placeholder="Full name" value={f.name} onChange={set("name")} />
        </div>
        <div>
          <label htmlFor="hb-phone">WhatsApp / Phone</label>
          <input id="hb-phone" name="phone" type="tel" autoComplete="tel" required maxLength={25} placeholder="+966 5x xxx xxxx" value={f.phone} onChange={set("phone")} />
        </div>
      </div>

      {state.status === "error" && <p role="alert" className="hb-error">{state.message}</p>}

      <button type="submit" disabled={pending} className="btn-gold-solid hb-cta">
        {pending ? "SENDING..." : "GET MY QUOTE"}
      </button>
      <p className="hb-note">No payment required to request a quotation.</p>
      <button type="button" className="hb-link" onClick={() => window.open(waUrl(whatsappText), "_blank", "noopener,noreferrer")}>
        <WhatsAppIcon size={15} /> Or send these details on WhatsApp
      </button>
    </form>
  );
}
