"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";
import { waUrl } from "@/lib/contact";

const STORAGE_KEY = "wa-greeting-dismissed";

/** Official WhatsApp glyph (24x24 viewBox). */
function WhatsAppLogo({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  );
}

/** Floating "WhatsApp Me" button with a greeting bubble (public pages only). */
export default function FloatingWhatsApp() {
  const pathname = usePathname();
  const [showGreeting, setShowGreeting] = useState(false);

  useEffect(() => {
    let dismissed = false;
    try {
      dismissed = sessionStorage.getItem(STORAGE_KEY) === "1";
    } catch {
      // storage unavailable: just show the greeting
    }
    if (dismissed) return;
    const t = setTimeout(() => setShowGreeting(true), 1500);
    return () => clearTimeout(t);
  }, []);

  function dismiss() {
    setShowGreeting(false);
    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // ignore
    }
  }

  if (pathname.startsWith("/admin")) return null;

  const wrap = {
    position: "fixed",
    right: "max(16px, env(safe-area-inset-right))",
    bottom: "max(16px, env(safe-area-inset-bottom))",
    zIndex: 50,
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-end",
    gap: "10px",
    maxWidth: "calc(100vw - 32px)",
  } as const;

  return (
    <div style={wrap}>
      {showGreeting && (
        <div
          role="dialog"
          aria-label="Chat with Saudia Cabs"
          style={{
            position: "relative",
            width: "220px",
            maxWidth: "100%",
            padding: "14px 36px 14px 16px",
            backgroundColor: "#fff",
            color: "#202A35",
            borderRadius: "12px 12px 4px 12px",
            boxShadow: "0 8px 28px rgba(0,0,0,0.22)",
            border: "1px solid #E3E8EE",
            fontSize: "13px",
            lineHeight: 1.45,
          }}
        >
          <strong style={{ display: "block", marginBottom: "2px" }}>Saudia Cabs</strong>
          Assalamu Alaikum! 👋 How can we help with your ride today? Message us on WhatsApp for a quick, fixed quote.
          <button
            type="button"
            onClick={dismiss}
            aria-label="Close greeting"
            style={{ position: "absolute", top: "8px", right: "8px", background: "none", border: "none", cursor: "pointer", color: "#5B6577", padding: "2px", display: "flex" }}
          >
            <X size={16} />
          </button>
        </div>
      )}

      <a
        href={waUrl("Salam, I would like to book a ride with Saudia Cabs.")}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp me"
        title="Chat on WhatsApp"
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "10px",
          width: "48px",
          height: "48px",
          justifyContent: "center",
          borderRadius: "50%",
          backgroundColor: "#25D366",
          color: "#fff",
          fontSize: "16px",
          fontWeight: 600,
          textDecoration: "none",
          boxShadow: "0 6px 20px rgba(0,0,0,0.28)",
        }}
      >
        <WhatsAppLogo size={26} />
      </a>
    </div>
  );
}
