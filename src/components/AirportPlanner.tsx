import Link from "next/link";
import { ArrowRight, Luggage, Users } from "lucide-react";
import { fleet } from "@/lib/fleet";

type Transfer = { title: string; href: string; detail: string };
type Guide = { label: string; href: string };

/**
 * "Plan your transfer" block for the airport service pages. It points to the route page for each
 * journey (those pages hold the route detail and booking), lists the vehicles with their real
 * seat and luggage counts from the fleet data, and links the matching guides. No prices.
 */
export default function AirportPlanner({
  airport,
  intro,
  transfers,
  tips,
  tipsHeading,
  guides,
}: {
  airport: string;
  intro: string;
  transfers: Transfer[];
  tips: string[];
  tipsHeading: string;
  guides: Guide[];
}) {
  const vehicles = fleet.filter((v) => ["toyota-camry", "hyundai-staria", "gmc-yukon", "toyota-hiace", "toyota-coaster"].includes(v.slug));
  return (
    <section className="section-padding">
      <div className="container" style={{ maxWidth: "1000px" }}>
        <h2 style={{ textAlign: "center", marginBottom: "12px" }}>Popular Transfers from {airport}</h2>
        <p style={{ textAlign: "center", fontSize: "16px", color: "#5B6472", maxWidth: "720px", margin: "0 auto 36px", lineHeight: 1.7 }}>{intro}</p>
        <div className="rg-2" style={{ display: "grid", gap: "18px", marginBottom: "48px" }}>
          {transfers.map((t) => (
            <Link key={t.href} href={t.href} style={{ display: "block", textDecoration: "none", backgroundColor: "#fff", border: "1px solid #E7E9EE", borderRadius: "8px", padding: "20px 22px" }}>
              <div style={{ fontSize: "17px", fontWeight: 700, color: "#00008B", marginBottom: "6px", display: "flex", alignItems: "center", gap: "8px" }}>
                {t.title} <ArrowRight size={16} aria-hidden="true" />
              </div>
              <p style={{ fontSize: "14.5px", color: "#5B6472", lineHeight: 1.65, margin: 0 }}>{t.detail}</p>
            </Link>
          ))}
        </div>

        <h2 style={{ textAlign: "center", marginBottom: "12px" }}>Which Vehicle Fits Your Group?</h2>
        <p style={{ textAlign: "center", fontSize: "16px", color: "#5B6472", maxWidth: "720px", margin: "0 auto 28px", lineHeight: 1.7 }}>
          Choose by passengers and luggage. If your group is close to the limit, take the next size up.
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))", gap: "14px", marginBottom: "48px" }}>
          {vehicles.map((v) => (
            <Link key={v.slug} href={`/fleet/${v.slug}/`} style={{ display: "block", textDecoration: "none", backgroundColor: "#F6F7F9", border: "1px solid #E7E9EE", borderRadius: "8px", padding: "16px" }}>
              <div style={{ fontSize: "15.5px", fontWeight: 700, color: "#14141A", marginBottom: "8px" }}>{v.name}</div>
              <div style={{ display: "flex", alignItems: "flex-start", gap: "6px", fontSize: "13.5px", color: "#5B6472", marginBottom: "4px" }}><Users size={14} aria-hidden="true" /> {v.seats} passengers</div>
              <div style={{ display: "flex", alignItems: "flex-start", gap: "6px", fontSize: "13.5px", color: "#5B6472" }}><Luggage size={14} aria-hidden="true" /> {v.luggage} bags</div>
            </Link>
          ))}
        </div>

        <div className="rg-2" style={{ display: "grid", gap: "28px", alignItems: "start" }}>
          <div>
            <h3 style={{ fontSize: "19px", color: "#14141A", marginBottom: "12px" }}>{tipsHeading}</h3>
            <ul style={{ margin: 0, paddingInlineStart: "20px", color: "#5B6472", fontSize: "15px", lineHeight: 1.75 }}>
              {tips.map((t) => (
                <li key={t} style={{ marginBottom: "6px" }}>{t}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3 style={{ fontSize: "19px", color: "#14141A", marginBottom: "12px" }}>Helpful Guides</h3>
            <ul style={{ margin: 0, paddingInlineStart: "20px", fontSize: "15px", lineHeight: 1.75 }}>
              {guides.map((g) => (
                <li key={g.href} style={{ marginBottom: "6px" }}>
                  <Link href={g.href} style={{ color: "#1E73BE", fontWeight: 600, textDecoration: "underline" }}>{g.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
