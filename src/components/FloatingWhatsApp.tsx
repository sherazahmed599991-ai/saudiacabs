"use client";

import { usePathname } from "next/navigation";
import { MessageCircle } from "lucide-react";
import { waUrl } from "@/lib/contact";

/** Fixed WhatsApp chat button on every public page (hidden in the admin panel). */
export default function FloatingWhatsApp() {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return null;

  return (
    <a
      href={waUrl("Salam, I would like to book a ride with Saudia Cabs.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      title="Chat on WhatsApp"
      style={{
        position: "fixed",
        right: "max(16px, env(safe-area-inset-right))",
        bottom: "max(16px, env(safe-area-inset-bottom))",
        zIndex: 50,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: "58px",
        height: "58px",
        borderRadius: "50%",
        backgroundColor: "#25D366",
        color: "#fff",
        boxShadow: "0 6px 20px rgba(0,0,0,0.28)",
      }}
    >
      <MessageCircle size={30} aria-hidden="true" />
    </a>
  );
}
