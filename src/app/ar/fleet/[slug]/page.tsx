import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle, Clock, Luggage, MapPin, Sparkles, Users, Wind } from "lucide-react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ArUnits from "@/components/ArUnits";
import { BreadcrumbSchema, FAQSchema } from "@/components/JsonLd";
import { BookingSteps } from "@/components/BookingSteps";
import { buildMetadata } from "@/lib/seo";
import { fleet, getVehicle } from "@/lib/fleet";
import { fleetAr, seatsAr, luggageAr } from "@/lib/fleet.ar";
import { getRoute } from "@/lib/routes";
import { hrefFor, routeLabel } from "@/lib/i18n";
import { waUrl } from "@/lib/contact";

export const dynamicParams = false;

export function generateStaticParams() {
  return fleet.map((v) => ({ slug: v.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const v = getVehicle(slug);
  const a = fleetAr[slug];
  if (!v || !a) return {};
  return buildMetadata({
    title: `${a.name} (${seatsAr(v.seats)}) للإيجار`,
    absoluteTitle: `${a.name} (${seatsAr(v.seats)}) للإيجار مع سائق | سعودية كابس`,
    description: `${a.name} خاصة بـ ${seatsAr(v.seats)} للعمرة والتنقل في السعودية. مكيفة ونظيفة والسائق مشمول. اطلب عرض سعر ثابت عبر واتساب.`,
    path: `/ar/fleet/${v.slug}/`,
  });
}

const link = { color: "#8F6F25", fontWeight: 600, textDecoration: "underline" } as const;

export default async function ArabicVehiclePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const v = getVehicle(slug);
  const a = fleetAr[slug];
  if (!v || !a) notFound();

  const quoteMsg = `السلام عليكم، أرغب في عرض سعر لـ ${a.name} (${seatsAr(v.seats)}).`;
  const routes = v.routeSlugs.map(getRoute).filter((r): r is NonNullable<typeof r> => !!r);

  return (
    <>
      <BreadcrumbSchema items={[
        { name: "الرئيسية", url: "/ar/" },
        { name: "الأسطول", url: "/ar/fleet/" },
        { name: a.name, url: `/ar/fleet/${v.slug}/` },
      ]} />
      <FAQSchema faqs={a.faqs} />
      <Header />
      <main id="main-content" style={{ flex: 1 }}>
        <section style={{ background: "var(--brand-gradient)", padding: "56px 0" }}>
          <div className="container rg-2" style={{ display: "grid", gap: "40px", alignItems: "center" }}>
            <div>
              <div style={{ display: "flex", gap: "8px", marginBottom: "14px", flexWrap: "wrap", fontSize: "14px" }}>
                <Link href="/ar/" style={{ color: "rgba(255,255,255,0.75)" }}>الرئيسية</Link>
                <span style={{ color: "rgba(255,255,255,0.5)" }}>/</span>
                <Link href="/ar/fleet/" style={{ color: "rgba(255,255,255,0.75)" }}>الأسطول</Link>
                <span style={{ color: "rgba(255,255,255,0.5)" }}>/</span>
                <span style={{ color: "#fff" }}>{a.name}</span>
              </div>
              <h1 style={{ color: "#fff", marginBottom: "14px" }}>{a.name} — {seatsAr(v.seats)}</h1>
              <p style={{ color: "rgba(255,255,255,0.88)", fontSize: "18px", lineHeight: 1.9, marginBottom: "22px" }}>{a.desc}</p>
              <div style={{ display: "flex", gap: "18px", color: "#EDEAD3", fontSize: "15px", marginBottom: "26px", flexWrap: "wrap" }}>
                <span style={{ display: "inline-flex", gap: "6px", alignItems: "center" }}><Users size={16} /> {seatsAr(v.seats)}</span>
                <span style={{ display: "inline-flex", gap: "6px", alignItems: "center" }}><Wind size={16} /> مكيفة</span>
                <span style={{ display: "inline-flex", gap: "6px", alignItems: "center" }}><Sparkles size={16} /> نظيفة وتُصان بانتظام</span>
                <span style={{ display: "inline-flex", gap: "6px", alignItems: "center" }}><Luggage size={16} /> {luggageAr(v.luggage)}</span>
              </div>
              <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
                <a href={waUrl(quoteMsg)} target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
                  <WhatsAppIcon size={17} /> اطلب عرض سعر ثابت
                </a>
                <Link href="/ar/book-online/" className="btn-outline" style={{ color: "#fff", borderColor: "rgba(255,255,255,0.7)" }}>
                  احجز أونلاين
                </Link>
              </div>
            </div>
            <div style={{ position: "relative", height: "300px", borderRadius: "10px", overflow: "hidden", backgroundColor: "#F3F5F8" }}>
              <Image src={v.src} alt={`${a.name} — سيارة ${seatsAr(v.seats)} لنقل العمرة`} fill priority style={{ objectFit: ["/Gmc.webp", "/camry.webp"].includes(v.src) ? "contain" : "cover" }} sizes="(max-width: 768px) 100vw, 50vw" />
            </div>
          </div>
        </section>

        <section className="section-padding">
          <div className="container" style={{ maxWidth: "860px" }}>
            <h2 style={{ fontSize: "26px", marginBottom: "16px" }}>مناسبة لـ</h2>
            <div className="rg-2" style={{ display: "grid", gap: "14px", marginBottom: "40px" }}>
              {a.idealFor.map((item) => (
                <div key={item} style={{ display: "flex", gap: "12px" }}>
                  <CheckCircle size={20} color="#8F6F25" style={{ flexShrink: 0, marginTop: "4px" }} />
                  <p style={{ fontSize: "15.5px", lineHeight: 1.9 }}>{item}</p>
                </div>
              ))}
            </div>

            {routes.length > 0 && (
              <>
                <h2 style={{ fontSize: "26px", marginBottom: "16px" }}>مسارات شائعة لـ {a.name}</h2>
                <ul style={{ paddingInlineStart: "20px", display: "grid", gap: "10px", marginBottom: "40px" }}>
                  {routes.map((r) => (
                    <li key={r.slug}>
                      <Link href={hrefFor("ar", `/routes/${r.slug}/`)} style={link}>{routeLabel("ar", r.from, r.to)}</Link>
                      <span style={{ color: "#5B6577", display: "inline-flex", gap: "12px", marginInlineStart: "10px", flexWrap: "wrap" }}>
                        <span style={{ display: "inline-flex", alignItems: "center", gap: "4px" }}><MapPin size={13} /> <ArUnits text={r.distance} /></span>
                        <span style={{ display: "inline-flex", alignItems: "center", gap: "4px" }}><Clock size={13} /> <ArUnits text={r.duration} /></span>
                      </span>
                    </li>
                  ))}
                </ul>
              </>
            )}

            <h2 style={{ fontSize: "26px", marginBottom: "16px" }}>قارن مع سياراتنا الأخرى</h2>
            <ul style={{ paddingInlineStart: "20px", display: "grid", gap: "10px", marginBottom: "36px" }}>
              {fleet.filter((o) => o.slug !== v.slug).map((o) => (
                <li key={o.slug}>
                  <Link href={`/ar/fleet/${o.slug}/`} style={link}>{fleetAr[o.slug].name}</Link>
                  <span style={{ color: "#5B6577" }}> — {seatsAr(o.seats)}. الأنسب لـ: {fleetAr[o.slug].idealFor[0]}.</span>
                </li>
              ))}
            </ul>

            <BookingSteps lang="ar" />
          </div>
        </section>

        <section style={{ backgroundColor: "#F3F5F8", borderTop: "1px solid #E3E8EE", padding: "64px 0" }}>
          <div className="container" style={{ maxWidth: "760px", margin: "0 auto" }}>
            <h2 style={{ textAlign: "center", marginBottom: "40px" }}>الأسئلة الشائعة</h2>
            {a.faqs.map(({ q, a: ans }) => (
              <div key={q} style={{ marginBottom: "24px", paddingBottom: "24px", borderBottom: "1px solid #E3E8EE" }}>
                <h3 style={{ fontSize: "17px", color: "#202A35", marginBottom: "8px" }}>{q}</h3>
                <p style={{ fontSize: "15px", lineHeight: 1.9 }}>{ans}</p>
              </div>
            ))}
            <p style={{ textAlign: "center", marginTop: "32px" }}>
              <Link href="/ar/fleet/" style={link}>اطّلع على الأسطول كاملًا</Link>
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
