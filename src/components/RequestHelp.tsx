import Link from "next/link";
import { faqGroups } from "@/lib/faqs";
import { faqGroupsAr } from "@/lib/faqs.ar";
import { hrefFor, type Lang } from "@/lib/i18n";

const TXT = {
  en: {
    heading: "What to include in your request",
    intro: "The more we know up front, the faster we can confirm your vehicle and fixed fare.",
    items: [
      "Pickup location and drop-off location (airport, hotel or another agreed place)",
      "Travel date and pickup time",
      "Number of passengers and how much luggage you have",
      "Your flight number for airport pickups, and let us know if your arrival time changes",
      "Your preferred vehicle, or ask us to recommend the best fit for your group",
      "For cross-border trips, the nationality of each traveller and their passport details",
    ],
    faqHeading: "Booking questions",
    more: "See all questions",
    sizes: "Not sure which vehicle? See the",
    fleet: "full fleet",
  },
  ar: {
    heading: "ما الذي يجب ذكره في طلبك",
    intro: "كلما أرسلت تفاصيل أكثر مسبقًا، تمكّنا من تأكيد سيارتك وأجرتك الثابتة بشكل أسرع.",
    items: [
      "موقع الانطلاق وموقع الوصول (مطار أو فندق أو أي مكان متفق عليه)",
      "تاريخ السفر ووقت الاستقبال",
      "عدد الركاب وكمية الأمتعة",
      "رقم رحلتك الجوية عند الاستقبال من المطار، وأخبرنا إذا تغيّر موعد وصولك",
      "السيارة التي تفضلها، أو اطلب منا ترشيح الأنسب لمجموعتك",
      "للرحلات عبر الحدود: جنسية كل مسافر وبيانات جواز سفره",
    ],
    faqHeading: "أسئلة عن الحجز",
    more: "كل الأسئلة الشائعة",
    sizes: "لست متأكدًا من السيارة؟ اطّلع على",
    fleet: "أسطولنا كاملًا",
  },
} as const;

export default function RequestHelp({ lang = "en" }: { lang?: Lang }) {
  const x = TXT[lang];
  const faqs = (lang === "ar" ? faqGroupsAr : faqGroups)[0].items;
  const link = { color: "#1E73BE", fontWeight: 600, textDecoration: "underline" } as const;
  return (
    <section style={{ padding: "8px 0 72px" }}>
      <div className="container" style={{ maxWidth: "820px" }}>
        <h2 style={{ fontSize: "26px", marginBottom: "10px" }}>{x.heading}</h2>
        <p style={{ marginBottom: "16px" }}>{x.intro}</p>
        <ul style={{ paddingInlineStart: "22px", display: "grid", gap: "8px", marginBottom: "14px" }}>
          {x.items.map((i) => (
            <li key={i} style={{ fontSize: "15.5px", lineHeight: 1.8 }}>{i}</li>
          ))}
        </ul>
        <p style={{ marginBottom: "36px" }}>
          {x.sizes} <Link href={hrefFor(lang, "/fleet/")} style={link}>{x.fleet}</Link>.
        </p>

        <h2 style={{ fontSize: "26px", marginBottom: "16px" }}>{x.faqHeading}</h2>
        {faqs.map(({ q, a }) => (
          <div key={q} style={{ marginBottom: "20px", paddingBottom: "20px", borderBottom: "1px solid #E7E9EE" }}>
            <h3 style={{ fontSize: "17px", color: "#14141A", marginBottom: "8px" }}>{q}</h3>
            <p style={{ fontSize: "15.5px", lineHeight: 1.8 }}>{a}</p>
          </div>
        ))}
        <p>
          <Link href={hrefFor(lang, "/faq/")} style={link}>{x.more}</Link>
        </p>
      </div>
    </section>
  );
}
