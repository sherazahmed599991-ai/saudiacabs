import type { Metadata } from "next";
import { boxSize } from "@/lib/vehicle-photo";
import Link from "next/link";
import Image from "next/image";
import { Users, Wind, Sparkles, Luggage, ArrowLeft } from "lucide-react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ServiceSchema, BreadcrumbSchema } from "@/components/JsonLd";
import { buildMetadata } from "@/lib/seo";
import { fleet } from "@/lib/fleet";
import { fleetAr, seatsAr, luggageAr } from "@/lib/fleet.ar";
import { waUrl } from "@/lib/contact";

export const metadata: Metadata = buildMetadata({
  title: "أسطول سيارات العمرة",
  absoluteTitle: "أسطول سيارات العمرة — من كامري إلى كوستر | سعودية كابس",
  description:
    "سيارات نظيفة ومكيفة للعمرة: تويوتا كامري (4 مقاعد)، هيونداي ستاريا وجي إم سي يوكن (7)، تويوتا هايس (11)، تويوتا كوستر (18). اطلب عرض سعر عبر واتساب.",
  path: "/ar/fleet/",
});

const tagColors: Record<string, string> = {
  economy: "#1E7E3A",
  premium: "#1E73BE",
  luxury: "#9334e6",
  group: "#B45309",
  "large group": "#C5221F",
};

function Card({ slug }: { slug: string }) {
  const v = fleet.find((f) => f.slug === slug)!;
  const a = fleetAr[slug];
  return (
    <article style={{ backgroundColor: "#fff", border: "1px solid #E7E9EE", borderRadius: "8px", overflow: "hidden" }}>
      <div style={{ position: "relative", ...boxSize(v.src, "220px"), backgroundColor: "#F6F7F9" }}>
        <Image src={v.src} alt={`${a.name} — سيارة ${seatsAr(v.seats)} للعمرة`} fill style={{ objectFit: "cover" }} sizes="(max-width: 768px) 100vw, 33vw" />
        <div style={{ position: "absolute", top: "12px", insetInlineStart: "12px", backgroundColor: tagColors[v.tag.toLowerCase()] ?? "#1E73BE", color: "#fff", fontSize: "12px", fontWeight: "600", padding: "4px 12px", borderRadius: "20px" }}>
          {a.tag}
        </div>
      </div>
      <div style={{ padding: "24px" }}>
        <p style={{ fontSize: "13px", fontWeight: "700", color: "#1E73BE", marginBottom: "4px" }}>{a.name}</p>
        <h2 style={{ fontSize: "15px", color: "#14141A", marginBottom: "10px", fontWeight: "700", lineHeight: "1.7" }}>{a.h2}</h2>
        <p style={{ fontSize: "14px", color: "#5B6472", marginBottom: "16px", lineHeight: "1.8" }}>{a.desc}</p>
        <div style={{ display: "flex", gap: "16px", marginBottom: "20px", flexWrap: "wrap" }}>
          <span style={{ display: "flex", alignItems: "center", gap: "5px", fontSize: "13px", color: "#5B6472" }}><Users size={14} color="#1E73BE" /> {seatsAr(v.seats)}</span>
          <span style={{ display: "flex", alignItems: "center", gap: "5px", fontSize: "13px", color: "#5B6472" }}><Wind size={14} color="#1E73BE" /> مكيفة</span>
          <span style={{ display: "flex", alignItems: "center", gap: "5px", fontSize: "13px", color: "#5B6472" }}><Sparkles size={14} color="#1E73BE" /> نظيفة</span>
          <span style={{ display: "flex", alignItems: "center", gap: "5px", fontSize: "13px", color: "#5B6472" }}><Luggage size={14} color="#1E73BE" /> {luggageAr(v.luggage)}</span>
        </div>
        <a
          href={waUrl(`السلام عليكم، أرغب في حجز ${a.name} (${seatsAr(v.seats)}) لنقل العمرة`)}
          target="_blank"
          rel="noopener noreferrer"
          style={{ display: "inline-flex", alignItems: "center", gap: "6px", backgroundColor: "#16866B", color: "#fff", fontSize: "14px", fontWeight: "600", padding: "10px 22px", borderRadius: "42px", textDecoration: "none" }}
        >
          <WhatsAppIcon size={15} /> احجز هذه السيارة
        </a>
        <Link href={`/ar/fleet/${slug}/`} style={{ display: "block", textAlign: "center", marginTop: "12px", fontSize: "14px", fontWeight: 600, color: "#1E73BE", textDecoration: "underline" }}>
          تفاصيل السيارة والمسارات
        </Link>
      </div>
    </article>
  );
}

export default function ArabicFleetPage() {
  const first = fleet.slice(0, 3);
  const rest = fleet.slice(3);
  return (
    <>
      <ServiceSchema
        name="أسطول سيارات العمرة"
        description="سيارات نظيفة ومكيفة من 4 إلى 18 مقعدًا للمعتمرين — تويوتا كامري وفورد توروس وهيونداي ستاريا وجي إم سي يوكن وتويوتا هايس وتويوتا كوستر."
        url="/ar/fleet/"
      />
      <BreadcrumbSchema items={[{ name: "الرئيسية", url: "/ar/" }, { name: "الأسطول", url: "/ar/fleet/" }]} />
      <Header />
      <main id="main-content">
        <section style={{ background: "var(--brand-gradient)", padding: "64px 0 56px" }}>
          <div className="container">
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "12px" }}>
              <Link href="/ar/" style={{ color: "rgba(255,255,255,0.7)", fontSize: "14px", textDecoration: "none" }}>الرئيسية</Link>
              <span style={{ color: "rgba(255,255,255,0.5)", fontSize: "14px" }}>/</span>
              <span style={{ color: "#fff", fontSize: "14px" }}>الأسطول</span>
            </div>
            <h1 style={{ color: "#fff", fontSize: "42px", fontWeight: "700", marginBottom: "16px" }}>أسطول سيارات العمرة</h1>
            <p style={{ color: "rgba(255,255,255,0.85)", fontSize: "18px", maxWidth: "620px", lineHeight: "1.9" }}>
              تويوتا كامري وفورد توروس وستاريا وجي إم سي وهايس وكوستر — سيارات نظيفة ومكيفة من 4 إلى 18 مقعدًا تناسب كل حجم مجموعة.
            </p>
          </div>
        </section>

        <section className="section-padding">
          <div className="container">
            <div className="rg-3" style={{ display: "grid", gap: "28px" }}>
              {first.map((v) => <Card key={v.slug} slug={v.slug} />)}
            </div>
            <div className="rg-3" style={{ display: "grid", gap: "28px", marginTop: "28px" }}>
              {rest.map((v) => <Card key={v.slug} slug={v.slug} />)}
            </div>
          </div>
        </section>

        <section style={{ backgroundColor: "#F6F7F9", borderTop: "1px solid #E7E9EE", padding: "64px 0" }}>
          <div className="container" style={{ textAlign: "center" }}>
            <h2 style={{ marginBottom: "16px" }}>لست متأكدًا من السيارة المناسبة؟</h2>
            <p style={{ fontSize: "17px", color: "#5B6472", marginBottom: "32px", lineHeight: 1.9 }}>راسلنا على واتساب وسنرشح لك أنسب سيارة لحجم مجموعتك.</p>
            <div style={{ display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap" }}>
              <a href={waUrl("السلام عليكم، أحتاج إلى مساعدة في اختيار السيارة المناسبة لمجموعتي")} target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: "8px", backgroundColor: "#16866B", color: "#fff", fontSize: "16px", fontWeight: "600", padding: "14px 36px", borderRadius: "42px", textDecoration: "none" }}>
                <WhatsAppIcon size={18} /> اسأل عبر واتساب
              </a>
              <Link href="/ar/book-online/" style={{ display: "inline-flex", alignItems: "center", gap: "8px", backgroundColor: "#16866B", color: "#fff", fontSize: "16px", fontWeight: "600", padding: "14px 36px", borderRadius: "42px", textDecoration: "none" }}>
                احجز الآن <ArrowLeft size={18} />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
