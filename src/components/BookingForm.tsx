"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { getVehicleByName } from "@/lib/fleet";
import { useFormStatus } from "react-dom";
import { Send } from "lucide-react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { submitBookingRequest } from "@/app/actions";
import type { BookingFormState } from "@/app/actions";
import { hrefFor, type Lang } from "@/lib/i18n";
import { VEHICLE_OPTIONS, vehicleCapacity } from "@/components/home/HeroQuote";

const initialBookingState: BookingFormState = { status: "idle", message: "" };

const TXT = {
  en: {
    heading: "Send a Booking Request",
    sub: "This is a booking request: it is not confirmed until we approve it. We'll follow up on WhatsApp.",
    honey: "Leave this field empty",
    name: "Full Name", namePh: "Your full name", phone: "Phone / WhatsApp", email: "Email Address (optional)",
    pax: "Vehicle type", paxSel: "Select", otherVehicle: "Other (write your request)", vehiclePh: "Tell us the vehicle or group size you need",
    service: "Service Type", serviceSel: "Select a service",
    paxCount: "Number of passengers", bags: "Number of luggage bags", over: "This vehicle takes up to {p} passengers and {l} bags. Choose a larger one, or tell us in the message.",
    date: "Travel Date", message: "Message (optional)", messagePh: "Pickup location, flight number, special requests...",
    vehicle: "Preferred vehicle",
    send: "Send Booking Request", sending: "Sending...",
    agree1: "By sending this form you agree to our", privacy: "Privacy Policy", and: "and", terms: "Terms",
    prefer: "Prefer WhatsApp? Chat with us directly",
  },
  ar: {
    heading: "أرسل طلب حجز",
    sub: "هذا طلب حجز، ولا يصبح مؤكدًا إلا بعد موافقتنا عليه. سنتواصل معك عبر واتساب.",
    honey: "اترك هذا الحقل فارغًا",
    name: "الاسم الكامل", namePh: "اكتب اسمك الكامل", phone: "الهاتف / واتساب", email: "البريد الإلكتروني (اختياري)",
    pax: "نوع السيارة", paxSel: "اختر", otherVehicle: "أخرى (اكتب طلبك)", vehiclePh: "اكتب السيارة أو حجم المجموعة المطلوب",
    service: "نوع الخدمة", serviceSel: "اختر الخدمة",
    paxCount: "عدد الركاب", bags: "عدد الحقائب", over: "الحد الأقصى لهذه السيارة — الركاب: {p}، الحقائب: {l}. اختر سيارة أكبر أو اكتب لنا في خانة الرسالة.",
    date: "تاريخ السفر", message: "رسالة (اختياري)", messagePh: "موقع الانطلاق، رقم الرحلة، طلبات خاصة...",
    vehicle: "السيارة المفضلة",
    send: "إرسال طلب الحجز", sending: "جارٍ الإرسال...",
    agree1: "بإرسال هذا النموذج فإنك توافق على", privacy: "سياسة الخصوصية", and: "و", terms: "الشروط",
    prefer: "هل تفضّل واتساب؟ تواصل معنا مباشرة",
  },
} as const;

// Option values stay English (that is what the admin Leads page and emails
// show); only the visible label changes.
const OTHER_VEHICLE = "Other vehicle request";
const SERVICE_OPTIONS: [string, string][] = [
  ["Airport Transfer — Jeddah (KAIA)", "التوصيل من/إلى مطار جدة (KAIA)"],
  ["Airport Transfer — Madinah (MED)", "التوصيل من/إلى مطار المدينة المنورة (MED)"],
  ["Ziyarat Tour — Makkah", "جولة زيارة — مكة المكرمة"],
  ["Ziyarat Tour — Madinah", "جولة زيارة — المدينة المنورة"],
  ["Makkah to Madinah", "من مكة المكرمة إلى المدينة المنورة"],
  ["Madinah to Makkah", "من المدينة المنورة إلى مكة المكرمة"],
  ["Riyadh to Doha (Qatar)", "من الرياض إلى الدوحة (قطر)"],
  ["Riyadh to Bahrain", "من الرياض إلى البحرين"],
  ["Riyadh to Kuwait", "من الرياض إلى الكويت"],
  ["Riyadh to Dubai (UAE)", "من الرياض إلى دبي (الإمارات)"],
  ["Riyadh to Abu Dhabi (UAE)", "من الرياض إلى أبوظبي (الإمارات)"],
  ["Group Package", "باقة مجموعات"],
];

const inputStyle = { width: "100%", padding: "11px 14px", fontSize: "15px", border: "1px solid #E7E9EE", borderRadius: "4px", color: "#14141A" };
const labelStyle = { display: "block", fontSize: "14px", fontWeight: "500", color: "#14141A", marginBottom: "8px" };

function SubmitButton({ label, pendingLabel }: { label: string; pendingLabel: string }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "8px",
        backgroundColor: pending ? "#AEB2E6" : "#1E73BE",
        color: "#fff",
        fontSize: "16px",
        fontWeight: "600",
        padding: "14px",
        borderRadius: "42px",
        border: "none",
        cursor: pending ? "not-allowed" : "pointer",
        width: "100%",
      }}
    >
      <Send size={17} /> {pending ? pendingLabel : label}
    </button>
  );
}

export default function BookingForm({ lang = "en" }: { lang?: Lang }) {
  const x = TXT[lang];
  const messageRef = useRef<HTMLTextAreaElement>(null);
  const [state, formAction] = useActionState(submitBookingRequest, initialBookingState);
  const formRef = useRef<HTMLFormElement>(null);
  const [veh, setVeh] = useState("");
  const [vehCustom, setVehCustom] = useState("");
  const [pax, setPax] = useState("");
  const [bags, setBags] = useState("");
  const capacity = vehicleCapacity(veh);
  const overCapacity = capacity && (Number(pax) > capacity.passengers || Number(bags) > capacity.luggage);
  // What gets saved in the "passengers" column (max 60 characters).
  const vehValue = veh === OTHER_VEHICLE ? `Other: ${vehCustom.trim() || "(not specified)"}`.slice(0, 60) : veh;

  // /book-online/?vehicle=Toyota%20Hiace pre-fills the message (name is checked against the fleet list).
  // Read after the page loads, so the form is part of the server-rendered page and does not
  // pop in later and push the content below it down.
  useEffect(() => {
    const vehicle = getVehicleByName(new URLSearchParams(window.location.search).get("vehicle") ?? "")?.name;
    const box = messageRef.current;
    if (vehicle && box && !box.value) box.value = `${x.vehicle}: ${vehicle}\n`;
  }, [x.vehicle]);

  useEffect(() => {
    if (state.status === "success") {
      formRef.current?.reset();
      // Clearing the controlled vehicle fields after a successful send.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setVeh("");
      setVehCustom("");
      setPax("");
      setBags("");
    }
  }, [state.status]);

  return (
    <section className="section-padding">
      <div className="container" style={{ maxWidth: "600px" }}>
        <h2 style={{ marginBottom: "8px", fontSize: "28px", textAlign: "center" }}>{x.heading}</h2>
        <p style={{ marginBottom: "32px", fontSize: "15px", color: "#5B6472", textAlign: "center" }}>
          {x.sub}
        </p>
        <form ref={formRef} action={formAction} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div aria-hidden="true" style={{ position: "absolute", left: "-10000px", width: 1, height: 1, overflow: "hidden" }}>
            <input type="hidden" name="lang" value={lang} />
            <label htmlFor="website">{x.honey}</label>
            <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
          </div>
          <div className="rg-2" style={{ display: "grid", gap: "20px" }}>
            <div>
              <label htmlFor="fullName" style={labelStyle}>{x.name}</label>
              <input id="fullName" name="fullName" type="text" autoComplete="name" required placeholder={x.namePh} style={inputStyle} />
            </div>
            <div>
              <label htmlFor="phone" style={labelStyle}>{x.phone}</label>
              <input id="phone" name="phone" type="tel" dir="ltr" autoComplete="tel" required placeholder="+966 xxx xxx xxx" style={inputStyle} />
            </div>
          </div>
          <div>
            <label htmlFor="email" style={labelStyle}>{x.email}</label>
            <input id="email" name="email" type="email" dir="ltr" autoComplete="email" placeholder="you@example.com" style={inputStyle} />
          </div>
          <div>
            <label htmlFor="passengers" style={labelStyle}>{x.pax}</label>
            <select id="passengers" value={veh} onChange={(e) => setVeh(e.target.value)} style={{ ...inputStyle, backgroundColor: "#fff" }}>
              <option value="">{x.paxSel}</option>
              {VEHICLE_OPTIONS.map(([v, ar]) => (
                <option key={v} value={v}>{lang === "ar" ? ar : v}</option>
              ))}
              <option value={OTHER_VEHICLE}>{x.otherVehicle}</option>
            </select>
            <input type="hidden" name="passengers" value={vehValue} />
            {veh === OTHER_VEHICLE && (
              <input aria-label={x.pax} value={vehCustom} onChange={(e) => setVehCustom(e.target.value)} placeholder={x.vehiclePh} maxLength={50} style={{ ...inputStyle, marginTop: "8px" }} />
            )}
          </div>
          <div className="rg-2" style={{ display: "grid", gap: "20px" }}>
            <div>
              <label htmlFor="passengerCount" style={labelStyle}>{x.paxCount}</label>
              <input id="passengerCount" name="passengerCount" type="number" inputMode="numeric" min={1} max={999} required value={pax} onChange={(e) => setPax(e.target.value)} style={inputStyle} />
            </div>
            <div>
              <label htmlFor="luggageCount" style={labelStyle}>{x.bags}</label>
              <input id="luggageCount" name="luggageCount" type="number" inputMode="numeric" min={0} max={999} required value={bags} onChange={(e) => setBags(e.target.value)} style={inputStyle} />
            </div>
          </div>
          {overCapacity && (
            <p role="status" style={{ fontSize: "13.5px", color: "#1E73BE", marginTop: "-10px" }}>
              {x.over.replace("{p}", String(capacity.passengers)).replace("{l}", String(capacity.luggage))}
            </p>
          )}
          <div>
            <label htmlFor="serviceType" style={labelStyle}>{x.service}</label>
            <select id="serviceType" name="serviceType" required defaultValue="" style={{ ...inputStyle, backgroundColor: "#fff" }}>
              <option value="" disabled>{x.serviceSel}</option>
              {SERVICE_OPTIONS.map(([v, ar]) => (
                <option key={v} value={v}>{lang === "ar" ? ar : v}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="travelDate" style={labelStyle}>{x.date}</label>
            <input id="travelDate" name="travelDate" type="date" style={inputStyle} />
          </div>
          <div>
            <label htmlFor="message" style={labelStyle}>{x.message}</label>
            <textarea id="message" name="message" rows={4} ref={messageRef} placeholder={x.messagePh} style={{ ...inputStyle, resize: "vertical", fontFamily: "inherit" }} />
          </div>

          {state.status !== "idle" && (
            <p
              role={state.status === "error" ? "alert" : "status"}
              aria-live="polite"
              style={{
                fontSize: "14px",
                fontWeight: 500,
                padding: "12px 16px",
                borderRadius: "6px",
                backgroundColor: state.status === "success" ? "#E3EEE5" : "#fde8e8",
                color: state.status === "success" ? "#00008B" : "#c0392b",
              }}
            >
              {state.message}
            </p>
          )}

          <SubmitButton label={x.send} pendingLabel={x.sending} />
            <p style={{ fontSize: "12.5px", color: "#5B6472", textAlign: "center" }}>
              {x.agree1} <a href={hrefFor(lang, "/privacy-policy/")} style={{ color: "#1E73BE", textDecoration: "underline" }}>{x.privacy}</a> {x.and}{lang === "ar" ? "" : " "}<a href={hrefFor(lang, "/terms-conditions/")} style={{ color: "#1E73BE", textDecoration: "underline" }}>{x.terms}</a>.
            </p>
        </form>

        <a
          href="https://wa.me/966598947503"
          target="_blank"
          rel="noopener noreferrer"
          style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", marginTop: "20px", color: "#16866B", fontSize: "14.5px", fontWeight: "600", textDecoration: "none" }}
        >
          <WhatsAppIcon size={17} /> {x.prefer}
        </a>
      </div>
    </section>
  );
}
