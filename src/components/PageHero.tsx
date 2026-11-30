import Link from "next/link";
import { UI, hrefFor, type Lang } from "@/lib/i18n";

/** Green hero band with breadcrumbs, used by the simple content pages. */
export default function PageHero({
  title,
  intro,
  crumbs,
  lang = "en",
}: {
  title: string;
  intro?: string;
  crumbs: { label: string; href?: string }[];
  lang?: Lang;
}) {
  return (
    <section style={{ background: "var(--brand-gradient)", padding: "64px 0 56px" }}>
      <div className="container">
        <div style={{ display: "flex", gap: "8px", marginBottom: "14px", flexWrap: "wrap", fontSize: "14px" }}>
          <Link href={hrefFor(lang, "/")} style={{ color: "rgba(255,255,255,0.75)" }}>{UI[lang].home}</Link>
          {crumbs.map((c) => (
            <span key={c.label} style={{ display: "contents" }}>
              <span style={{ color: "rgba(255,255,255,0.5)" }}>/</span>
              {c.href ? (
                <Link href={c.href} style={{ color: "rgba(255,255,255,0.75)" }}>{c.label}</Link>
              ) : (
                <span style={{ color: "#fff" }}>{c.label}</span>
              )}
            </span>
          ))}
        </div>
        <h1 style={{ color: "#fff", marginBottom: intro ? "14px" : 0 }}>{title}</h1>
        {intro && (
          <p style={{ color: "rgba(255,255,255,0.88)", fontSize: "18px", maxWidth: "720px", lineHeight: 1.75 }}>{intro}</p>
        )}
      </div>
    </section>
  );
}
