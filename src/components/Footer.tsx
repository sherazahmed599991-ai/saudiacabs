"use client";

import Image from "next/image";
import { todayInRiyadh } from "@/lib/format";
import { Phone, MapPin, Heart, ChevronRight, ChevronLeft } from "lucide-react";
import { FACEBOOK_URL, GOOGLE_BUSINESS_URL, INSTAGRAM_URL } from "@/lib/contact";
import { usePathname } from "next/navigation";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { UI, hrefFor, langFromPath, type Lang } from "@/lib/i18n";

function links(lang: Lang) {
  const t = UI[lang];
  const h = (p: string) => hrefFor(lang, p);
  return {
    quick: [
      { label: t.home, href: h("/") },
      { label: t.services, href: h("/services/") },
      { label: t.fleet, href: h("/fleet/") },
      { label: t.pricing, href: h("/pricing/") },
      { label: t.about, href: h("/about/") },
      { label: t.blog, href: h("/blog/") },
      { label: t.locations, href: h("/locations/") },
      { label: t.routes, href: h("/routes/") },
      { label: t.faq, href: h("/faq/") },
      { label: t.bookOnline, href: h("/book-online/") },
      { label: t.contact, href: h("/contact/") },
      { label: t.partners, href: h("/partners/") },
    ],
    services: [
      { label: t.airportTransfer, href: h("/services/airport-transfer/") },
      { label: t.ziyaratTours, href: h("/services/ziyarat-tours/") },
      { label: lang === "ar" ? "مكة ↔ المدينة" : "Makkah ↔ Madinah", href: h("/services/makkah-madinah-transfer/") },
      { label: t.miqat, href: h("/services/miqat-transfer/") },
      { label: t.group, href: h("/services/group-packages/") },
    ],
  };
}

export default function Footer() {
  const lang = langFromPath(usePathname());
  const t = UI[lang];
  const { quick: quickLinks, services } = links(lang);
  const arrow = lang === "ar" ? <ChevronLeft size={14} /> : <ChevronRight size={14} />;
  return (
    <footer style={{ backgroundColor: "#F6F7F9", color: "#14141A", borderTop: "1px solid #E7E9EE", padding: "48px 0 24px" }}>
      <div className="container">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "2fr 1fr 1fr",
            gap: "48px",
            marginBottom: "40px",
          }}
        >
          {/* Brand */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "16px" }}>
              <div
                style={{
                  position: "relative",
                  width: "40px",
                  height: "40px",
                  borderRadius: "50%",
                  overflow: "hidden",
                  flexShrink: 0,
                  border: "1px solid rgba(20,20,26,0.2)",
                }}
              >
                <Image src="/logo.jpeg" alt="Saudia Cabs logo" fill style={{ objectFit: "cover" }} sizes="40px" />
              </div>
              <span style={{ fontSize: "18px", fontWeight: "700", color: "#14141A" }}>
                Saudia Cabs
              </span>
            </div>

            <div style={{ display: "flex", alignItems: "flex-start", gap: "8px", marginBottom: "12px" }}>
              <MapPin size={16} color="#5B6472" style={{ marginTop: "3px", flexShrink: 0 }} />
              <p style={{ fontSize: "14px", color: "#5B6472", lineHeight: "1.6" }}>
                {t.footerServing}
              </p>
            </div>

            <div style={{ display: "flex", gap: "10px", marginTop: "20px" }}>
              <a
                href="https://wa.me/966598947503"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                  backgroundColor: "#16866B",
                  color: "#ffffff",
                  fontSize: "13px",
                  fontWeight: "500",
                  padding: "9px 16px",
                  borderRadius: "42px",
                  textDecoration: "none",
                }}
              >
                <WhatsAppIcon size={15} />
                {t.whatsapp}
              </a>
              <a
                href="tel:+966598947503"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                  backgroundColor: "#16866B",
                  color: "#ffffff",
                  fontSize: "13px",
                  fontWeight: "500",
                  padding: "9px 16px",
                  borderRadius: "42px",
                  textDecoration: "none",
                }}
              >
                <Phone size={15} />
                <span dir="ltr">+966 59 894 7503</span>
              </a>
            </div>

            <div style={{ display: "flex", gap: "10px", marginTop: "12px", flexWrap: "wrap" }}>
              <a
                href={FACEBOOK_URL}
                target="_blank"
                rel="noopener noreferrer me"
                aria-label={t.facebook}
                style={{ display: "flex", alignItems: "center", gap: "6px", border: "1px solid #3B5775", color: "#14141A", fontSize: "13px", fontWeight: "500", padding: "8px 14px", borderRadius: "42px", textDecoration: "none" }}
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
                  <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.413c0-3.025 1.792-4.697 4.533-4.697 1.312 0 2.686.236 2.686.236v2.971h-1.514c-1.491 0-1.956.93-1.956 1.886v2.264h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073Z" />
                </svg>
                {t.facebook}
              </a>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer me"
                aria-label={t.instagram}
                style={{ display: "flex", alignItems: "center", gap: "6px", border: "1px solid #3B5775", color: "#14141A", fontSize: "13px", fontWeight: "500", padding: "8px 14px", borderRadius: "42px", textDecoration: "none" }}
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
                {t.instagram}
              </a>
              <a
                href={GOOGLE_BUSINESS_URL}
                target="_blank"
                rel="noopener noreferrer me"
                aria-label={t.googleProfile}
                style={{ display: "flex", alignItems: "center", gap: "6px", border: "1px solid #3B5775", color: "#14141A", fontSize: "13px", fontWeight: "500", padding: "8px 14px", borderRadius: "42px", textDecoration: "none" }}
              >
                <MapPin size={15} />
                {t.googleProfile}
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{ color: "#14141A", fontSize: "15px", fontWeight: "600", marginBottom: "16px" }}>
              {t.quickLinks}
            </h4>
            {quickLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "4px",
                  fontSize: "14px",
                  color: "#5B6472",
                  marginBottom: "10px",
                  textDecoration: "none",
                  transition: "color 0.2s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#1E73BE")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#5B6472")}
              >
                {arrow}
                {link.label}
              </a>
            ))}
          </div>

          {/* Services */}
          <div>
            <h4 style={{ color: "#14141A", fontSize: "15px", fontWeight: "600", marginBottom: "16px" }}>
              {t.services}
            </h4>
            {services.map((service) => (
              <a
                key={service.label}
                href={service.href}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "4px",
                  fontSize: "14px",
                  color: "#5B6472",
                  marginBottom: "10px",
                  textDecoration: "none",
                  transition: "color 0.2s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#1E73BE")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#5B6472")}
              >
                {arrow}
                {service.label}
              </a>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div
          style={{
            borderTop: "1px solid #D5D9E3",
            paddingTop: "24px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "12px",
          }}
        >
          {/* Pages built last year keep showing that year; without the flag React re-renders the whole page. */}
          <p suppressHydrationWarning style={{ fontSize: "13px", color: "#5B6472" }}>
            © {todayInRiyadh().slice(0, 4)} {lang === "ar" ? "سعودية كابس" : "Saudia Cabs"}. {t.rights}
          </p>
          <nav aria-label="Legal" style={{ display: "flex", gap: "18px", fontSize: "13px" }}>
            <a href="/terms-conditions/" style={{ color: "#5B6472" }}>{t.terms}</a>
            <a href="/privacy-policy/" style={{ color: "#5B6472" }}>{t.privacy}</a>
          </nav>
          <p style={{ fontSize: "13px", color: "#5B6472", display: "flex", alignItems: "center", gap: "4px" }}>
            {t.madeFor} <Heart size={13} color="#e8453c" fill="#e8453c" /> {t.madeFor2}
          </p>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          footer .container > div:first-child {
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
            gap: 24px 16px !important;
            margin-bottom: 24px !important;
          }
          footer .container > div:first-child > div:first-child { grid-column: 1 / -1; }
        }
      `}</style>
    </footer>
  );
}
