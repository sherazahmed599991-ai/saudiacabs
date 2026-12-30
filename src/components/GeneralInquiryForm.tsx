"use client";

import { useActionState, useEffect, useRef } from "react";
import { useFormStatus } from "react-dom";
import { Phone, MapPin, Clock, Send } from "lucide-react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { submitBookingRequest } from "@/app/actions";
import type { BookingFormState } from "@/app/actions";
import { hrefFor, type Lang } from "@/lib/i18n";

const initialState: BookingFormState = { status: "idle", message: "" };

const TXT = {
  en: {
    honey: "Leave this field empty", name: "Full Name", namePh: "Your full name", phone: "Phone / WhatsApp",
    send: "Send Message", sending: "Sending...",
    agree1: "By sending this form you agree to our", privacy: "Privacy Policy", and: "and", terms: "Terms",
    reach: "Reach Us Directly", chat: "Chat on WhatsApp", bookInstead: "Looking to book a ride instead?",
    respond: "Message us on WhatsApp and we will reply.",
    info: [
      ["WhatsApp", "+966 59 894 7503"], ["Phone", "+966 59 894 7503"], ["Service Area", "Makkah, Madinah, Jeddah, Riyadh & Dammam"], ["Booking enquiries", "24 hours / 7 days a week"],
    ],
  },
  ar: {
    honey: "اترك هذا الحقل فارغًا", name: "الاسم الكامل", namePh: "اكتب اسمك الكامل", phone: "الهاتف / واتساب",
    send: "إرسال الرسالة", sending: "جارٍ الإرسال...",
    agree1: "بإرسال هذا النموذج فإنك توافق على", privacy: "سياسة الخصوصية", and: "و", terms: "الشروط",
    reach: "تواصل معنا مباشرة", chat: "تحدث معنا عبر واتساب", bookInstead: "هل ترغب في حجز رحلة؟",
    respond: "راسلنا على واتساب وسنرد عليك.",
    info: [
      ["واتساب", "+966 59 894 7503"], ["الهاتف", "+966 59 894 7503"], ["منطقة الخدمة", "مكة المكرمة والمدينة المنورة وجدة"], ["استفسارات الحجز", "على مدار الساعة طوال أيام الأسبوع"],
    ],
  },
} as const;

const contactInfo = [
  { Icon: WhatsAppIcon, label: "WhatsApp", value: "+966 59 894 7503", href: "https://wa.me/966598947503", color: "#25D366" },
  { Icon: Phone, label: "Phone", value: "+966 59 894 7503", href: "tel:+966598947503", color: "#1E73BE" },
  { Icon: MapPin, label: "Service Area", value: "Makkah, Madinah, Jeddah, Riyadh & Dammam", href: null, color: "#fa7b17" },
  { Icon: Clock, label: "Booking enquiries", value: "24 hours / 7 days a week", href: null, color: "#34a853" },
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

// General questions, not a trip booking — same booking_requests pipeline
// (so it still shows up in /admin/leads) but with a fixed service type and
// none of the trip-specific fields (passengers, travel date).
export default function GeneralInquiryForm({
  serviceType = "General Inquiry",
  heading = "Send Us a Message",
  messageLabel = "Message",
  messagePlaceholder = "How can we help?",
  lang = "en",
}: {
  serviceType?: string;
  heading?: string;
  messageLabel?: string;
  messagePlaceholder?: string;
  lang?: Lang;
}) {
  const x = TXT[lang];
  const [state, formAction] = useActionState(submitBookingRequest, initialState);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.status === "success") {
      formRef.current?.reset();
    }
  }, [state.status]);

  return (
    <section className="section-padding">
      <div className="container rg-2" style={{ display: "grid", gap: "60px", alignItems: "start" }}>
        {/* Form */}
        <div>
          <h2 style={{ marginBottom: "28px", fontSize: "28px" }}>{heading}</h2>
          <form ref={formRef} action={formAction} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            <input type="hidden" name="serviceType" value={serviceType} />
            <input type="hidden" name="lang" value={lang} />
            <div aria-hidden="true" style={{ position: "absolute", left: "-10000px", width: 1, height: 1, overflow: "hidden" }}>
              <label htmlFor="website">{x.honey}</label>
              <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
            </div>
            <div>
              <label htmlFor="fullName" style={labelStyle}>{x.name}</label>
              <input id="fullName" name="fullName" type="text" autoComplete="name" required placeholder={x.namePh} style={inputStyle} />
            </div>
            <div>
              <label htmlFor="phone" style={labelStyle}>{x.phone}</label>
              <input id="phone" name="phone" type="tel" dir="ltr" autoComplete="tel" required placeholder="+966 xxx xxx xxx" style={inputStyle} />
            </div>
            <div>
              <label htmlFor="message" style={labelStyle}>{messageLabel}</label>
              <textarea id="message" name="message" rows={5} required placeholder={messagePlaceholder} style={{ ...inputStyle, resize: "vertical", fontFamily: "inherit" }} />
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
        </div>

        {/* Contact Info */}
        <div>
          <h2 style={{ marginBottom: "28px", fontSize: "28px" }}>{x.reach}</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "16px", marginBottom: "36px" }}>
            {contactInfo.map(({ Icon, href, color }, i) => {
              const label = x.info[i][0];
              const value = x.info[i][1];
              return (
              <div key={i} style={{ backgroundColor: "#fff", border: "1px solid #E7E9EE", borderRadius: "8px", padding: "20px 24px", display: "flex", alignItems: "center", gap: "16px" }}>
                <div style={{ width: "44px", height: "44px", backgroundColor: `${color}15`, borderRadius: "10px", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <Icon size={22} color={color} />
                </div>
                <div>
                  <div style={{ fontSize: "13px", color: "#5B6472", marginBottom: "4px" }}>{label}</div>
                  {href ? (
                    <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" dir={value.startsWith("+") ? "ltr" : undefined} style={{ fontSize: "16px", fontWeight: "600", color: "#14141A", textDecoration: "none", unicodeBidi: "isolate" }}>{value}</a>
                  ) : (
                    <span style={{ fontSize: "16px", fontWeight: "600", color: "#14141A" }}>{value}</span>
                  )}
                </div>
              </div>
              );
            })}
          </div>
          <a href="https://wa.me/966598947503" target="_blank" rel="noopener noreferrer" style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "10px", backgroundColor: "#16866B", color: "#fff", fontSize: "17px", fontWeight: "600", padding: "16px", borderRadius: "8px", textDecoration: "none", marginBottom: "12px" }}>
            <WhatsAppIcon size={22} /> {x.chat}
          </a>
          <a href={hrefFor(lang, "/book-online/")} style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "10px", backgroundColor: "#16866B", color: "#fff", fontSize: "17px", fontWeight: "600", padding: "16px", borderRadius: "8px", textDecoration: "none" }}>
            {x.bookInstead}
          </a>
          <p style={{ fontSize: "13px", color: "#5B6472", marginTop: "16px", textAlign: "center" }}>{x.respond}</p>
        </div>
      </div>
    </section>
  );
}
