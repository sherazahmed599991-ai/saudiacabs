import Link from "next/link";
import { CheckCircle } from "lucide-react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { waUrl } from "@/lib/contact";

const link = { color: "#8F6F25", fontWeight: 600, textDecoration: "underline" } as const;

const POINTS = [
  "Send your arrival date, flight number, number of passengers and bags. We reply on WhatsApp with a fixed quote and confirm availability for your date.",
  "Your pickup point is confirmed with you on WhatsApp before you travel. Tell us as soon as you can if your flight time changes.",
  "Payment terms are agreed with you when the booking is confirmed on WhatsApp.",
  "Vehicles seat 4 to 18 passengers, and each has a set luggage allowance. Tell us your group size and bags and we will suggest the right vehicle.",
  "Ask us about child seats and about driver language preferences when you book.",
];

/**
 * "Booking from abroad": only facts the rest of the site already states
 * (WhatsApp quote, fixed fare, flight number, payment agreed on WhatsApp).
 */
export default function BookFromAbroad() {
  return (
    <section className="section-padding" aria-label="Booking from abroad">
      <div className="container" style={{ maxWidth: "820px" }}>
        <h2 style={{ marginBottom: "14px" }}>Booking from abroad before you travel</h2>
        <p style={{ fontSize: "16.5px", marginBottom: "22px" }}>
          Planning an Umrah or a visit to Saudi Arabia from overseas, for example from the UK, the US, Pakistan, Indonesia,
          Malaysia or the Gulf? You can arrange your transport before you fly. Message us on WhatsApp on +966 59 894 7503 (include
          the +966 country code) or <Link href="/book-online/" style={link}>use the online booking form</Link>.
        </p>
        <div style={{ display: "grid", gap: "12px", marginBottom: "22px" }}>
          {POINTS.map((p) => (
            <div key={p} style={{ display: "flex", gap: "12px" }}>
              <CheckCircle size={20} color="#8F6F25" style={{ flexShrink: 0, marginTop: "2px" }} />
              <p style={{ fontSize: "15.5px" }}>{p}</p>
            </div>
          ))}
        </div>
        <p style={{ marginBottom: "22px" }}>
          Compare the <Link href="/fleet/" style={link}>vehicles and seat counts</Link>, check <Link href="/pricing/" style={link}>starting prices</Link> or
          read the <Link href="/faq/" style={link}>booking FAQ</Link>.
        </p>
        <a href={waUrl("Hello Saudia Cabs, I am travelling to Saudi Arabia and would like a quote for an airport pickup.")} target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
          <WhatsAppIcon size={17} /> Ask for a quote on WhatsApp
        </a>
      </div>
    </section>
  );
}
