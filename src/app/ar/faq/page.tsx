import type { Metadata } from "next";
import Link from "next/link";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import { BreadcrumbSchema, FAQSchema } from "@/components/JsonLd";
import { buildMetadata } from "@/lib/seo";
import { allFaqsAr, faqGroupsAr } from "@/lib/faqs.ar";
import { waUrl } from "@/lib/contact";

export const metadata: Metadata = buildMetadata({
  title: "الأسئلة الشائعة",
  absoluteTitle: "الأسئلة الشائعة — الحجز والمطار والنقل | سعودية كابس",
  description:
    "إجابات عن الحجز وعروض الأسعار الثابتة والاستقبال من المطار وجولات الزيارة والميقات والسيارات ومناطق التغطية في السعودية. اسأل عبر واتساب عن أي شيء آخر.",
  path: "/ar/faq/",
});

export default function ArabicFaqPage() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: "الرئيسية", url: "/ar/" }, { name: "الأسئلة الشائعة", url: "/ar/faq/" }]} />
      <FAQSchema faqs={allFaqsAr} />
      <Header />
      <main id="main-content" style={{ flex: 1 }}>
        <PageHero
          lang="ar"
          title="الأسئلة الشائعة"
          intro="إجابات سريعة عن الحجز والاستقبال من المطار وخدمات العمرة والسيارات. لم تجد سؤالك؟ راسلنا على واتساب."
          crumbs={[{ label: "الأسئلة الشائعة" }]}
        />
        <section className="section-padding">
          <div className="container" style={{ maxWidth: "820px" }}>
            {faqGroupsAr.map((g) => (
              <div key={g.title} style={{ marginBottom: "44px" }}>
                <h2 style={{ fontSize: "26px", marginBottom: "20px" }}>{g.title}</h2>
                {g.items.map(({ q, a }) => (
                  <div key={q} style={{ marginBottom: "22px", paddingBottom: "22px", borderBottom: "1px solid #E3E8EE" }}>
                    <h3 style={{ fontSize: "17px", color: "#202A35", marginBottom: "8px" }}>{q}</h3>
                    <p style={{ fontSize: "15.5px", lineHeight: 1.9 }}>{a}</p>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </section>
        <section style={{ backgroundColor: "#F3F5F8", borderTop: "1px solid #E3E8EE", padding: "56px 0" }}>
          <div className="container" style={{ textAlign: "center" }}>
            <h2 style={{ marginBottom: "14px" }}>ما زال لديك سؤال؟</h2>
            <p style={{ marginBottom: "26px" }}>نرد عادةً خلال دقائق على واتساب.</p>
            <div style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" }}>
              <a href={waUrl("السلام عليكم، لدي سؤال")} target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
                <WhatsAppIcon size={17} /> اسأل عبر واتساب
              </a>
              <Link href="/ar/contact/" className="btn-outline">اتصل بنا</Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
