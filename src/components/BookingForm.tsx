"use client";

import { useActionState, useEffect, useRef } from "react";
import { useSearchParams } from "next/navigation";
import { getVehicleByName } from "@/lib/fleet";
import { useFormStatus } from "react-dom";
import { Send } from "lucide-react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { submitBookingRequest } from "@/app/actions";
import type { BookingFormState } from "@/app/actions";
import { hrefFor, type Lang } from "@/lib/i18n";

const initialBookingState: BookingFormState = { status: "idle", message: "" };

const TXT = {
  en: {
    heading: "Send a Booking Request",
    sub: "We'll follow up on WhatsApp within minutes, and email you a confirmation if you share your email.",
    honey: "Leave this field empty",
    name: "Full Name", namePh: "Your full name", phone: "Phone / WhatsApp", email: "Email Address (optional)",
    pax: "Number of Passengers", paxSel: "Select passengers",
    service: "Service Type", serviceSel: "Select a service",
    date: "Travel Date", message: "Message (optional)", messagePh: "Pickup location, flight number, special requests...",
    vehicle: "Preferred vehicle",
    send: "Send Booking Request", sending: "Sending...",
    agree1: "By sending this form you agree to our", privacy: "Privacy Policy", and: "and", terms: "Terms",
    prefer: "Prefer WhatsApp? Chat with us directly",
  },
  ar: {
    heading: "أرسل طلب حجز",
    sub: "سنتواصل معك عبر واتساب خلال دقائق، وسنرسل لك تأكيدًا على بريدك الإلكتروني إذا كتبته.",
    honey: "اترك هذا الحقل فارغًا",
    name: "الاسم الكامل", namePh: "اكتب اسمك الكامل", phone: "الهاتف / واتساب", email: "البريد الإلكتروني (اختياري)",
    pax: "عدد الركاب", paxSel: "اختر عدد الركاب",
    service: "نوع الخدمة", serviceSel: "اختر الخدمة",
    date: "تاريخ السفر", message: "رسالة (اختياري)", messagePh: "موقع الانطلاق، رقم الرحلة، طلبات خاصة...",
    vehicle: "السيارة المفضلة",
    send: "إرسال طلب الحجز", sending: "جارٍ الإرسال...",
    agree1: "بإرسال هذا النموذج فإنك توافق على", privacy: "سياسة الخصوصية", and: "و", terms: "الشروط",
    prefer: "تفضّل واتساب؟ تواصل معنا مباشرة",
  },
} as const;

// Option values stay English (that is what the admin Leads page and emails
// show); only the visible label changes.
const PAX_OPTIONS: [string, string][] = [
  ["1 – 4 Passengers", "1 – 4 ركاب"],
  ["5 – 7 Passengers", "5 – 7 ركاب"],
  ["8 – 11 Passengers", "8 – 11 راكبًا"],
  ["12 – 17 Passengers", "12 – 17 راكبًا"],
  ["17+ Passengers (multiple vehicles)", "أكثر من 17 راكبًا (عدة مركبات)"],
];
const SERVICE_OPTIONS: [string, string][] = [
  ["Airport Transfer — Jeddah (KAIA)", "التوصيل من/إلى مطار جدة (KAIA)"],
  ["Airport Transfer — Madinah (AMAA)", "التوصيل من/إلى مطار المدينة المنورة (AMAA)"],
  ["Ziyarat Tour — Makkah", "جولة زيارة — مكة المكرمة"],
  ["Ziyarat Tour — Madinah", "جولة زيارة — المدينة المنورة"],
  ["Makkah to Madinah", "من مكة المكرمة إلى المدينة المنورة"],
  ["Madinah to Makkah", "من المدينة المنورة إلى مكة المكرمة"],
  ["Group Package", "باقة مجموعات"],
];

const inputStyle = { width: "100%", padding: "11px 14px", fontSize: "15px", border: "1px solid #E3E8EE", borderRadius: "4px", color: "#202A35" };
const labelStyle = { display: "block", fontSize: "14px", fontWeight: "500", color: "#202A35", marginBottom: "8px" };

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
        backgroundColor: pending ? "#B8A878" : "#8F6F25",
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
  // /book-online/?vehicle=Toyota%20Hiace pre-fills the message (name is checked against the fleet list).
  const vehicle = getVehicleByName(useSearchParams().get("vehicle") ?? "")?.name;
  const [state, formAction] = useActionState(submitBookingRequest, initialBookingState);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.status === "success") {
      formRef.current?.reset();
    }
  }, [state.status]);

  return (
    <section className="section-padding">
      <div className="container" style={{ maxWidth: "600px" }}>
        <h2 style={{ marginBottom: "8px", fontSize: "28px", textAlign: "center" }}>{x.heading}</h2>
        <p style={{ marginBottom: "32px", fontSize: "15px", color: "#5B6577", textAlign: "center" }}>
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
            <select id="passengers" name="passengers" style={{ ...inputStyle, backgroundColor: "#fff" }}>
              <option value="">{x.paxSel}</option>
              {PAX_OPTIONS.map(([v, ar]) => (
                <option key={v} value={v}>{lang === "ar" ? ar : v}</option>
              ))}
            </select>
          </div>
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
            <textarea id="message" name="message" rows={4} defaultValue={vehicle ? `${x.vehicle}: ${vehicle}
` : undefined} placeholder={x.messagePh} style={{ ...inputStyle, resize: "vertical", fontFamily: "inherit" }} />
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
                color: state.status === "success" ? "#102A43" : "#c0392b",
              }}
            >
              {state.message}
            </p>
          )}

          <SubmitButton label={x.send} pendingLabel={x.sending} />
            <p style={{ fontSize: "12.5px", color: "#5B6577", textAlign: "center" }}>
              {x.agree1} <a href={hrefFor(lang, "/privacy-policy/")} style={{ color: "#8F6F25", textDecoration: "underline" }}>{x.privacy}</a> {x.and} <a href={hrefFor(lang, "/terms-conditions/")} style={{ color: "#8F6F25", textDecoration: "underline" }}>{x.terms}</a>.
            </p>
        </form>

        <a
          href="https://wa.me/966598947503"
          target="_blank"
          rel="noopener noreferrer"
          style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", marginTop: "20px", color: "#25D366", fontSize: "14.5px", fontWeight: "600", textDecoration: "none" }}
        >
          <WhatsAppIcon size={17} /> {x.prefer}
        </a>
      </div>
    </section>
  );
}
