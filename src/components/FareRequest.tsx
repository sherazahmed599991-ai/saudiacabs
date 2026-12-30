import WhatsAppIcon from "@/components/WhatsAppIcon";
import { waUrl } from "@/lib/contact";
import { FARE_TXT } from "@/lib/fare-request";
import type { Lang } from "@/lib/i18n";

/** "Fare on Request" strip with a WhatsApp button, shown beside the trip facts. */
export default function FareRequest({ message, lang = "en" }: { message: string; lang?: Lang }) {
  const t = FARE_TXT[lang];
  return (
    <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "16px", justifyContent: "space-between", border: "1px solid #AEB2E6", borderRadius: "8px", backgroundColor: "#EEF1FF", padding: "20px", marginBottom: "24px" }}>
      <div style={{ flex: "1 1 280px", minWidth: 0 }}>
        <p style={{ fontSize: "18px", fontWeight: 700, color: "#00008B", marginBottom: "4px" }}>{t.price}</p>
        <p style={{ fontSize: "15px", lineHeight: lang === "ar" ? 1.9 : 1.65 }}>{t.note}</p>
      </div>
      <a href={waUrl(message)} target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
        <WhatsAppIcon size={17} /> {t.button}
      </a>
    </div>
  );
}
