import { renderInline } from "@/components/blog/RichText";
import type { RouteSection } from "@/lib/route-content";

/** Headed text sections (paragraphs, optional table and list) used by route and city pages. */
export default function ContentSections({ sections, lang = "en" }: { sections: RouteSection[]; lang?: "en" | "ar" }) {
  const lh = lang === "ar" ? 1.95 : undefined;
  return (
    <>
      {sections.map((s) => (
        <section key={s.heading} style={{ marginBottom: "36px" }}>
          <h2 style={{ fontSize: "26px", marginBottom: "12px" }}>{s.heading}</h2>
          {s.paragraphs?.map((p) => (
            <p key={p} style={{ marginBottom: "12px", lineHeight: lh }}>{renderInline(p)}</p>
          ))}
          {s.table && (
            <div style={{ overflowX: "auto", margin: "16px 0" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "14.5px", minWidth: "560px" }}>
                <thead>
                  <tr>
                    {s.table.head.map((h) => (
                      <th key={h} style={{ textAlign: "start", padding: "10px 12px", backgroundColor: "#00008B", color: "#fff", fontWeight: 600 }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {s.table.rows.map((r) => (
                    <tr key={r[0]}>
                      {r.map((c, i) => (
                        <td key={i} style={{ padding: "10px 12px", border: "1px solid #E7E9EE", verticalAlign: "top", fontWeight: i === 0 ? 600 : 400, color: i === 0 ? "#14141A" : undefined }}>{c}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {s.bullets && (
            <ul style={{ paddingInlineStart: "22px", listStyle: "disc", display: "grid", gap: "8px" }}>
              {s.bullets.map((b) => (
                <li key={b} style={{ lineHeight: lh }}>{renderInline(b)}</li>
              ))}
            </ul>
          )}
        </section>
      ))}
    </>
  );
}
