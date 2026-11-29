"use client";

import { useActionState, useEffect, useRef } from "react";
import { useFormStatus } from "react-dom";
import { Phone, MapPin, Clock, Send } from "lucide-react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { submitBookingRequest } from "@/app/actions";
import type { BookingFormState } from "@/app/actions";

const initialState: BookingFormState = { status: "idle", message: "" };

const contactInfo = [
  { Icon: WhatsAppIcon, label: "WhatsApp", value: "+966 59 894 7503", href: "https://wa.me/966598947503", color: "#25D366" },
  { Icon: Phone, label: "Phone", value: "+966 59 894 7503", href: "tel:+966598947503", color: "#8F6F25" },
  { Icon: MapPin, label: "Service Area", value: "Makkah, Madinah & Jeddah", href: null, color: "#fa7b17" },
  { Icon: Clock, label: "Availability", value: "24 hours / 7 days a week", href: null, color: "#34a853" },
];

const inputStyle = { width: "100%", padding: "11px 14px", fontSize: "15px", border: "1px solid #E3E8EE", borderRadius: "4px", color: "#202A35" };
const labelStyle = { display: "block", fontSize: "14px", fontWeight: "500", color: "#202A35", marginBottom: "8px" };

function SubmitButton() {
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
      <Send size={17} /> {pending ? "Sending..." : "Send Message"}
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
}: {
  serviceType?: string;
  heading?: string;
  messageLabel?: string;
  messagePlaceholder?: string;
}) {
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
            <div aria-hidden="true" style={{ position: "absolute", left: "-10000px", width: 1, height: 1, overflow: "hidden" }}>
              <label htmlFor="website">Leave this field empty</label>
              <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
            </div>
            <div>
              <label htmlFor="fullName" style={labelStyle}>Full Name</label>
              <input id="fullName" name="fullName" type="text" autoComplete="name" required placeholder="Your full name" style={inputStyle} />
            </div>
            <div>
              <label htmlFor="phone" style={labelStyle}>Phone / WhatsApp</label>
              <input id="phone" name="phone" type="tel" autoComplete="tel" required placeholder="+966 xxx xxx xxx" style={inputStyle} />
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
                  color: state.status === "success" ? "#102A43" : "#c0392b",
                }}
              >
                {state.message}
              </p>
            )}

            <SubmitButton />
            <p style={{ fontSize: "12.5px", color: "#5B6577", textAlign: "center" }}>
              By sending this form you agree to our <a href="/privacy-policy/" style={{ color: "#8F6F25", textDecoration: "underline" }}>Privacy Policy</a> and <a href="/terms-conditions/" style={{ color: "#8F6F25", textDecoration: "underline" }}>Terms</a>.
            </p>
          </form>
        </div>

        {/* Contact Info */}
        <div>
          <h2 style={{ marginBottom: "28px", fontSize: "28px" }}>Reach Us Directly</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "16px", marginBottom: "36px" }}>
            {contactInfo.map(({ Icon, label, value, href, color }) => (
              <div key={label} style={{ backgroundColor: "#fff", border: "1px solid #E3E8EE", borderRadius: "8px", padding: "20px 24px", display: "flex", alignItems: "center", gap: "16px" }}>
                <div style={{ width: "44px", height: "44px", backgroundColor: `${color}15`, borderRadius: "10px", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <Icon size={22} color={color} />
                </div>
                <div>
                  <div style={{ fontSize: "13px", color: "#5B6577", marginBottom: "4px" }}>{label}</div>
                  {href ? (
                    <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" style={{ fontSize: "16px", fontWeight: "600", color: "#202A35", textDecoration: "none" }}>{value}</a>
                  ) : (
                    <span style={{ fontSize: "16px", fontWeight: "600", color: "#202A35" }}>{value}</span>
                  )}
                </div>
              </div>
            ))}
          </div>
          <a href="https://wa.me/966598947503" target="_blank" rel="noopener noreferrer" style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "10px", backgroundColor: "#16866B", color: "#fff", fontSize: "17px", fontWeight: "600", padding: "16px", borderRadius: "8px", textDecoration: "none", marginBottom: "12px" }}>
            <WhatsAppIcon size={22} /> Chat on WhatsApp
          </a>
          <a href="/book-online/" style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "10px", backgroundColor: "#16866B", color: "#fff", fontSize: "17px", fontWeight: "600", padding: "16px", borderRadius: "8px", textDecoration: "none" }}>
            Looking to book a ride instead?
          </a>
          <p style={{ fontSize: "13px", color: "#5B6577", marginTop: "16px", textAlign: "center" }}>We typically respond within 5 minutes on WhatsApp.</p>
        </div>
      </div>
    </section>
  );
}
