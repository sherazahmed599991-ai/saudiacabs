"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";
import { waUrl } from "@/lib/contact";
import WhatsAppIcon from "@/components/WhatsAppIcon";

const STORAGE_KEY = "wa-greeting-dismissed";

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
        <WhatsAppIcon size={26} />
      </a>
    </div>
  );
}
