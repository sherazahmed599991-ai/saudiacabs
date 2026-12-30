import Link from "next/link";
import { routes, routeTitle } from "@/lib/routes";
import { blogPosts } from "@/lib/blog-data";
import { hrefFor, type Lang } from "@/lib/i18n";

const STEPS = {
  en: [
    { title: "Send your trip details", text: "Message us on WhatsApp or use the online form with your date, pickup, drop-off, passengers and luggage." },
    { title: "Get a fixed quote", text: "We reply with the agreed fare before you confirm. No meters and no hidden charges." },
    { title: "Confirm and travel", text: "Your private vehicle takes your group directly to its destination, with no shared shuttle stops." },
  ],
  ar: [
    { title: "أرسل تفاصيل رحلتك", text: "راسلنا عبر واتساب أو استخدم نموذج الحجز مع التاريخ وموقع الانطلاق والوجهة وعدد الركاب والأمتعة." },
    { title: "احصل على عرض سعر ثابت", text: "نرد عليك بالأجرة المتفق عليها قبل أن تؤكد. بلا عدّاد وبلا رسوم خفية." },
    { title: "أكّد وسافر", text: "تنقل مركبتك الخاصة مجموعتك مباشرة إلى وجهتها، دون توقفات مشتركة." },
  ],
} as const;

const STEPS_TXT = {
  en: { heading: "How booking works", form: "Open the booking form" },
  ar: { heading: "كيف يتم الحجز", form: "افتح نموذج الحجز" },
} as const;

/** "How booking works": the same facts the rest of the site already states. */
export function BookingSteps({ lang = "en" }: { lang?: Lang }) {
  const steps = STEPS[lang];
  const x = STEPS_TXT[lang];
  return (
    <section style={{ padding: "8px 0 8px" }} aria-label={x.heading}>
      <h2 style={{ fontSize: "26px", marginBottom: "16px" }}>{x.heading}</h2>
      <ol style={{ listStyle: "none", display: "grid", gap: "14px", marginBottom: "36px", padding: 0 }}>
        {steps.map((s, i) => (
          <li key={s.title} style={{ display: "flex", gap: "14px" }}>
            <span
              aria-hidden="true"
              style={{ flexShrink: 0, width: "30px", height: "30px", borderRadius: "50%", backgroundColor: "#00008B", color: "#AEB2E6", fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "14px" }}
            >
              {i + 1}
            </span>
            <p style={{ fontSize: "15.5px", lineHeight: lang === "ar" ? 1.9 : undefined }}>
              <strong style={{ color: "#14141A" }}>{s.title}.</strong> {s.text}{" "}
              {i === 0 && (
                <Link href={hrefFor(lang, "/book-online/")} style={{ color: "#1E73BE", fontWeight: 600, textDecoration: "underline" }}>
                  {x.form}
                </Link>
              )}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}

function firstWord(place: string): string {
  return place.split(/[\s,(]+/)[0].toLowerCase();
}

/**
 * Other routes and blog guides that mention the same places. Built from the
 * site's own route and blog data, so each page gets a different list.
 */
export function RelatedContent({ places, excludeRoute }: { places: string[]; excludeRoute?: string }) {
  const keys = places.map(firstWord).filter(Boolean);
  const crossBorder = routes.find((r) => r.slug === excludeRoute)?.group === "GCC";
  const relatedRoutes = routes
    .filter((r) => r.slug !== excludeRoute && keys.some((k) => `${r.from} ${r.to}`.toLowerCase().includes(k)))
    // Cross-border pages list the other cross-border routes first.
    .sort((a, b) => (crossBorder ? Number(b.group === "GCC") - Number(a.group === "GCC") : 0))
    .slice(0, 6);
  const guides = blogPosts.filter((p) => keys.some((k) => p.title.toLowerCase().includes(k))).slice(0, 4);

  if (relatedRoutes.length === 0 && guides.length === 0) return null;
  const link = { color: "#1E73BE", fontWeight: 600, textDecoration: "underline" } as const;

  return (
    <section aria-label="Related routes and guides" style={{ marginTop: "8px" }}>
      {relatedRoutes.length > 0 && (
        <>
          <h2 style={{ fontSize: "26px", marginBottom: "12px" }}>Other routes you may need</h2>
          <ul style={{ paddingLeft: "20px", marginBottom: "28px", display: "grid", gap: "8px" }}>
            {relatedRoutes.map((r) => (
              <li key={r.slug}>
                <Link href={`/routes/${r.slug}/`} style={link}>{routeTitle(r)}</Link>
                {r.distance && <span style={{ color: "#5B6472" }}> — {r.distance}, {r.duration}</span>}
              </li>
            ))}
          </ul>
        </>
      )}
      {guides.length > 0 && (
        <>
          <h2 style={{ fontSize: "26px", marginBottom: "12px" }}>Travel guides</h2>
          <ul style={{ paddingLeft: "20px", marginBottom: "12px", display: "grid", gap: "8px" }}>
            {guides.map((p) => (
              <li key={p.slug}>
                <Link href={`/blog/${p.slug}/`} style={link}>{p.title}</Link>
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}
