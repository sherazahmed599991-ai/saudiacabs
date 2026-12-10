import { HomeOffers } from "@/components/offers/OfferBanner";
import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import Image from "next/image";
import { Luggage, Car, MapPin, Plane, Users, ArrowLeft, Sparkles, Star, Wind, Clock, ShieldCheck, DollarSign, Landmark, Mountain } from "lucide-react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BookingForm from "@/components/BookingForm";
import HeroQuote from "@/components/home/HeroQuote";
import { LocalBusinessSchema, WebsiteSchema, FAQSchema } from "@/components/JsonLd";
import ArUnits from "@/components/ArUnits";
import { formatFromAr, vehicleFromSar } from "@/lib/pricing";
import { buildMetadata } from "@/lib/seo";
import { luggageAr, seatsAr } from "@/lib/fleet.ar";
import { getVehicleByName } from "@/lib/fleet";
import { routes } from "@/lib/routes";
import { hrefFor, routeLabel } from "@/lib/i18n";
import { waUrl } from "@/lib/contact";

export const metadata: Metadata = buildMetadata({
  title: "سعودية كابس — سائق خاص وسيارات أجرة في السعودية",
  absoluteTitle: "سعودية كابس — سائق خاص وسيارات أجرة في السعودية",
  description:
    "سائق خاص وسيارات أجرة وتوصيل من المطار ورحلات عبر الحدود في أنحاء السعودية: الرياض وجدة ومكة والمدينة والدمام. أسعار ثابتة وخدمة على مدار الساعة.",
  path: "/ar/",
  keywords: [
    "سائق خاص السعودية",
    "سيارة أجرة السعودية",
    "توصيل من مطار جدة إلى مكة",
    "توصيل من مطار المدينة المنورة",
    "تاكسي الرياض",
    "نقل المعتمرين",
    "جولات زيارة مكة",
    "جولات زيارة المدينة",
    "سعودية كابس",
  ],
});

const h = (p: string) => hrefFor("ar", p);

const stats = [
  { number: "5000+", label: "معتمر سعيد" },
  { number: "8+", label: "سنوات من الخبرة" },
  { number: "50+", label: "مركبة" },
  { number: "24/7", label: "دعم متواصل" },
];

const trustPoints = [
  { Icon: Clock, title: "دعم على مدار الساعة", desc: "دعم الحجز وتوفر السائقين في أي وقت، مهما كان موعد هبوط رحلتك." },
  { Icon: Car, title: "توصيل خاص من الباب إلى الباب", desc: "بلا توقفات مشتركة — تنقل مركبتك الخاصة مجموعتك مباشرة إلى وجهتها." },
  { Icon: ShieldCheck, title: "سائقون ذوو خبرة", desc: "سائقون يعرفون طرق المملكة ورحلات المعتمرين، ويتحدثون العربية والإنجليزية والأردية." },
  { Icon: Wind, title: "سيارات نظيفة ومريحة", desc: "تُنظَّف جميع المركبات وتُصان بانتظام لرحلة مريحة وآمنة." },
  { Icon: DollarSign, title: "أسعار ثابتة", desc: "تعرف الأجرة المتفق عليها قبل التأكيد — بلا عدّاد وبلا رسوم خفية." },
  { Icon: WhatsAppIcon, title: "الحجز عبر واتساب", desc: "أرسل تفاصيل رحلتك واحصل على عرض سعر ثابت خلال دقائق، دون الحاجة لتحميل تطبيق." },
];

const airports = [
  { Icon: Plane, name: "مطار جدة (KAIA)", href: "/services/airport-transfer/jeddah/" },
  { Icon: Plane, name: "مطار المدينة المنورة (AMAA)", href: "/services/airport-transfer/madinah/" },
  { Icon: Landmark, name: "مطار الرياض", href: "/services/airport-transfer/riyadh/" },
  { Icon: Mountain, name: "مطار العلا", href: "/services/airport-transfer/alula/" },
  { Icon: MapPin, name: "مطار الطائف", href: "/services/airport-transfer/taif/" },
];

const umrahServices = [
  { title: "من مطار جدة إلى مكة المكرمة", desc: "توصيل عند الوصول مباشرة إلى فندقك في مكة.", href: "/services/airport-transfer/jeddah/" },
  { title: "من مكة المكرمة إلى المدينة المنورة", desc: "توصيل مباشر بين المدينتين المقدستين.", href: "/services/makkah-madinah-transfer/" },
  { title: "من المدينة المنورة إلى مكة المكرمة", desc: "توصيل مباشر في الاتجاهين.", href: "/services/makkah-madinah-transfer/" },
  { title: "زيارة مكة المكرمة", desc: "زيارات مصحوبة بسائق إلى جبل النور وجبل ثور وغيرهما.", href: "/services/ziyarat-tours/" },
  { title: "زيارة المدينة المنورة", desc: "زيارات مصحوبة بسائق إلى جبل أحد ومسجد قباء وغيرهما.", href: "/services/ziyarat-tours/" },
  { title: "التوصيل إلى الميقات", desc: "توقف عند الميقات لتُحرم، ثم نتابع إلى مكة المكرمة.", href: "/services/miqat-transfer/" },
];

const fleet = [
  { src: "/camry.webp", name: "تويوتا كامري", en: "Toyota Camry", seats: 4, bestFor: "الأزواج / العائلات الصغيرة" },
  { src: "/staria.webp", name: "هيونداي ستاريا", en: "Hyundai Staria", seats: 7, bestFor: "العائلات" },
  { src: "/Gmc.webp", name: "جي إم سي يوكن", en: "GMC Yukon", seats: 7, bestFor: "فاخرة / VIP" },
  { src: "/hiace-11-seater.webp", name: "تويوتا هايس", en: "Toyota Hiace", seats: 11, bestFor: "المجموعات" },
  { src: "/coaster-17-seater.webp", name: "تويوتا كوستر", en: "Toyota Coaster", seats: 18, bestFor: "المجموعات الكبيرة" },
];

const whyUs = [
  { title: "مركبة خاصة", desc: "تسافر مجموعتك معًا دون توقفات مشتركة." },
  { title: "خدمة من الباب إلى الباب", desc: "استقبال من المطار أو الفندق أو أي موقع آخر متفق عليه." },
  { title: "سائقون محترفون", desc: "سائقون ذوو خبرة يعرفون طرق المملكة ورحلات المعتمرين." },
  { title: "تسعير واضح", desc: "تعرف الأجرة المتفق عليها قبل التأكيد." },
  { title: "دعم عبر واتساب", desc: "تواصل سهل قبل رحلتك وأثناءها." },
  { title: "متاحون على مدار الساعة", desc: "دعم الحجز في أي وقت تحتاجه." },
];

const bookingSteps = [
  { step: "01", title: "أرسل تفاصيل رحلتك", desc: "موقع الانطلاق والوجهة والتاريخ والوقت وعدد الركاب والسيارة المفضلة." },
  { step: "02", title: "احصل على عرض السعر", desc: "نؤكد لك السيارة والأجرة المتفق عليها عبر واتساب." },
  { step: "03", title: "قابل سائقك", desc: "يصل السائق إلى نقطة الاستقبال المتفق عليها ويأخذك مباشرة إلى وجهتك." },
];

const testimonials = [
  { name: "Siddique Ahmed", country: "المملكة المتحدة", text: "خدمة استثنائية! كانت جي إم سي يوكن نظيفة تمامًا، والسائق مهذب جدًا. تم الحجز عبر واتساب في أقل من دقيقتين.", stars: 5 },
  { name: "Zainab Bint Omar", country: "إندونيسيا", text: "حجزنا تويوتا هايس لعائلتنا المكونة من 9 أفراد. كان التكييف ممتازًا، وكان السائق يعرف مواقع الزيارة جيدًا. أنصح بها بشدة!", stars: 5 },
  { name: "Mustafa Kamal", country: "تركيا", text: "سعر ثابت وسيارة نظيفة ووصول في الموعد. جعلت سعودية كابس رحلتنا بين مكة والمدينة خالية من القلق.", stars: 5 },
];

const tips = [
  { title: "من مطار جدة إلى مكة: ما يجب أن يعرفه الحجاج", category: "دليل الحاج", readTime: "3 دقائق قراءة", desc: "أين ترتدي الإحرام وتنوي، وكيف تنجز إجراءات الجوازات بكفاءة في مطار KAIA." },
  { title: "دليل سيارات الأجرة من مكة إلى المدينة", category: "دليل المسار", readTime: "3 دقائق قراءة", desc: "ما يمكن توقعه في الرحلة بين المدينتين ومدتها وكيفية حجز توصيل مباشر." },
  { title: "اختيار السيارة المناسبة لمجموعة العمرة", category: "نصائح الأسطول", readTime: "دقيقتان قراءة", desc: "دليل مقارنة بين سياراتنا حسب حجم المجموعة والأمتعة." },
];

const faqs: { q: string; a: string; related?: { label: string; href: string } }[] = [
  { q: "كم تبلغ أجرة سيارة أجرة خاصة من مطار جدة إلى مكة؟", a: "تعتمد الأجرة على السيارة التي تختارها وحجم المجموعة. نقدم أسعارًا ثابتة وشاملة بلا رسوم خفية — راسلنا على واتساب لعرض سعر فوري.", related: { label: "اطّلع على خدمة التوصيل من مطار جدة", href: "/services/airport-transfer/jeddah/" } },
  { q: "هل تقدمون رحلات خاصة بين مكة والمدينة؟", a: "نعم. رحلات خاصة ومباشرة بين مكة المكرمة والمدينة المنورة، وتستغرق نحو 4–5 ساعات بالسيارة. راسلنا على واتساب للحصول على عرض سعر ثابت.", related: { label: "خدمة التوصيل بين مكة والمدينة", href: "/services/makkah-madinah-transfer/" } },
  { q: "هل يمكنني حجز سيارة من مطار المدينة المنورة؟", a: "نعم. نوفر التوصيل من مطار الأمير محمد بن عبدالعزيز (AMAA) مباشرة إلى فندقك في المدينة المنورة، ثم إلى مكة المكرمة إن لزم.", related: { label: "اكتشف خدمة التوصيل من مطار المدينة", href: "/services/airport-transfer/madinah/" } },
  { q: "كيف أحجز سيارة أجرة عبر واتساب؟", a: "اضغط على أي زر «اطلب عرض سعر» أو «احجز الآن» في موقعنا لفتح محادثة واتساب مباشرة. أرسل موقع الانطلاق والوجهة وتاريخ السفر والسيارة المفضلة — ونؤكد خلال دقائق. لا حاجة لبطاقة ائتمان.", related: { label: "زر صفحة الحجز", href: "/book-online/" } },
  { q: "هل يمكنني اختيار السيارة؟", a: "نعم. أخبرنا بعدد الركاب وما تفضله وسنؤكد التوفر — من كامري بأربعة مقاعد إلى كوستر بثمانية عشر مقعدًا.", related: { label: "اطّلع على أسطولنا كاملًا", href: "/fleet/" } },
  { q: "هل تقدمون جولات زيارة بسيارة أجرة؟", a: "نعم. جولات زيارة خاصة إلى أبرز المعالم الدينية في مكة المكرمة والمدينة المنورة، مع سائقين يعرفون كل موقع.", related: { label: "اكتشف جولات الزيارة", href: "/services/ziyarat-tours/" } },
  { q: "هل تقدمون التوصيل إلى الميقات؟", a: "نعم. نتوقف عند الميقات المناسب لمسارك لتُحرم، ثم نتابع مباشرة إلى مكة المكرمة — دون رسوم إضافية مقابل الانتظار.", related: { label: "تعرّف على التوصيل إلى الميقات", href: "/services/miqat-transfer/" } },
  { q: "كيف ألتقي بالسائق في المطار؟", a: "يتابع السائق موعد وصول رحلتك وينتظرك في منطقة الوصول، ويتواصل معك عبر واتساب فور هبوطك." },
  { q: "هل أسعاركم ثابتة؟", a: "نعم. تُتفق جميع الأسعار وتُثبَّت عند الحجز — بلا رسوم خفية أو تسعير متغير أو رسوم إضافية على وقت الانتظار." },
  { q: "ما المدن والمطارات التي تخدمونها؟", a: "نقل المعتمرين في مكة المكرمة والمدينة المنورة وجدة هو تركيزنا الأساسي، لكننا نقدم خدمة سيارات الأجرة الخاصة في أنحاء المملكة العربية السعودية — ومنها الرياض وأبها وتبوك والعلا والطائف. نتولى التوصيل من مطارات جدة (KAIA) والمدينة (AMAA) والرياض والعلا والطائف، ويمكننا تقديم عرض سعر لأي مدينة أخرى عند الطلب.", related: { label: "اطّلع على جميع خيارات التوصيل من المطارات", href: "/services/airport-transfer/" } },
];

const cardLink = { textDecoration: "none", display: "block" } as const;
const gold = { color: "#8F6F25", fontWeight: 600 } as const;


function VehicleBox({ car }: { car: (typeof fleet)[number] }) {
  const price = formatFromAr(vehicleFromSar(car.en));
  const luggage = getVehicleByName(car.en)?.luggage;
  return (
    <article style={{ backgroundColor: "#fff", border: "1px solid #E3E8EE", borderRadius: "12px", overflow: "hidden", display: "flex", flexDirection: "column", boxShadow: "0 4px 16px rgba(16,42,67,0.06)" }}>
      <Link href={h("/fleet/")} aria-label={`تفاصيل ${car.name}`} style={{ display: "block" }}>
        <div style={{ position: "relative", height: "250px", backgroundColor: "#F3F5F8" }}>
          <Image src={car.src} alt={`${car.name} — سيارة أجرة في المملكة العربية السعودية`} fill style={{ objectFit: ["/Gmc.webp", "/camry.webp"].includes(car.src) ? "contain" : "cover" }} sizes="(max-width: 768px) 100vw, 33vw" />
        </div>
      </Link>
      <div style={{ padding: "22px 24px 24px", display: "flex", flexDirection: "column", flex: 1 }}>
        <h3 style={{ fontSize: "20px", color: "#202A35", marginBottom: "6px" }}>{car.name}</h3>
        <div style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "14px", color: "#5B6577", marginBottom: "4px" }}>
          <Users size={15} color="#C6A15B" /> {seatsAr(car.seats)}
        </div>
        {luggage !== undefined && (
          <div style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "14px", color: "#5B6577", marginBottom: "4px" }}>
            <Luggage size={15} color="#C6A15B" /> {luggageAr(luggage)}
          </div>
        )}
        <p style={{ fontSize: "14px", color: "#5B6577", marginBottom: "14px" }}>الأنسب لـ: {car.bestFor}</p>
        <div style={{ fontSize: "12px", color: "#5B6577" }}>السعر يبدأ من</div>
        <div style={{ fontSize: "22px", fontWeight: 700, color: "#8F6F25", marginBottom: "18px" }}>{price ?? "اطلب عرض سعر"}</div>
        <div style={{ display: "flex", gap: "14px", alignItems: "center", flexWrap: "wrap", marginTop: "auto" }}>
          <a
            href={waUrl(`السلام عليكم، أرغب في عرض سعر لـ ${car.name}`)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp"
            style={{ padding: "10px 20px", fontSize: "14px" }}
          >
            <WhatsAppIcon size={15} /> اطلب عرض سعر
          </a>
          <Link href={h("/fleet/")} style={{ fontSize: "14px", color: "#8F6F25", fontWeight: 600, textDecoration: "underline" }}>عرض السيارة</Link>
        </div>
      </div>
    </article>
  );
}

export default function ArabicHome() {
  const featuredRoutes = routes.filter((r) => r.group !== "GCC").slice(0, 8);

  return (
    <>
      <LocalBusinessSchema />
      <WebsiteSchema />
      <FAQSchema faqs={faqs} />
      <Header />
      <main id="main-content" style={{ flex: 1 }}>
        {/* 1. Hero */}
        <section
          className="hero-section"
          style={{ backgroundColor: "#0A1020", color: "#fff", padding: "36px 0 72px", position: "relative", overflow: "hidden" }}
        >
          <Image src="/hero-suv.jpg" alt="" width={1752} height={897} fetchPriority="high" sizes="100vw" className="hero-bg" />
          <div
            aria-hidden="true"
            style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(8,13,26,0.84) 0%, rgba(17,24,39,0.6) 45%, rgba(8,13,26,0.92) 100%)" }}
          />
          <div className="container" style={{ position: "relative", textAlign: "center" }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", backgroundColor: "rgba(201,162,75,0.16)", border: "1px solid rgba(201,162,75,0.6)", color: "#E9D08E", fontSize: "14px", fontWeight: "500", padding: "6px 16px", borderRadius: "20px", marginBottom: "22px" }}>
              <Sparkles size={15} />
              نقل موثوق منذ 2016
            </div>
            <h1 className="hero-h1" style={{ color: "#ffffff", fontSize: "46px", fontWeight: "700", lineHeight: 1.5, maxWidth: "900px", margin: "0 auto 20px", textShadow: "0 2px 14px rgba(0,0,0,0.5)" }}>
              خدمات السائق الخاص وسيارات الأجرة{" "}
              <span style={{ color: "#E2C275" }}>في جميع أنحاء المملكة العربية السعودية</span>
            </h1>
            <p style={{ color: "rgba(255,255,255,0.92)", fontSize: "18px", maxWidth: "700px", margin: "0 auto 30px", lineHeight: "1.9", textShadow: "0 1px 8px rgba(0,0,0,0.5)" }}>
              استمتع بنقل خاص فاخر في جميع أنحاء المملكة العربية السعودية. نوفر سائقين محترفين وخدمات سيارات أجرة موثوقة
              وتوصيلًا من المطارات ونقلًا مريحًا وفاخرًا في الرياض وجدة ومكة المكرمة والمدينة المنورة والدمام،
              ونقلًا عبر حدود دول الخليج وما بعدها.
            </p>
            <div style={{ display: "flex", gap: "14px", flexWrap: "wrap", justifyContent: "center", marginBottom: "22px" }}>
              <Link href={h("/book-online/")} className="btn-gold">
                احجز الآن <ArrowLeft size={18} />
              </Link>
              <a
                href={waUrl("السلام عليكم، أرغب في الحصول على عرض سعر ثابت لسيارة أجرة خاصة")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline"
                style={{ color: "#ffffff", borderColor: "rgba(255,255,255,0.7)", display: "inline-flex", alignItems: "center", gap: "8px" }}
              >
                <WhatsAppIcon size={18} /> عرض سعر ثابت عبر واتساب
              </a>
            </div>
            <p style={{ color: "rgba(255,255,255,0.8)", fontSize: "14px" }}>
              نخدم جميع أنحاء المملكة &nbsp;·&nbsp; أسعار ثابتة &nbsp;·&nbsp; حجز على مدار الساعة
            </p>

            <div className="hero-photo-m">
              <Image
                src="/hero-suv.jpg"
                alt="سيارة جي إم سي يوكن دينالي سوداء أمام أفق الرياض ليلًا"
                width={1752}
                height={897}
                sizes="(max-width: 700px) 92vw, 1px"
                style={{ width: "100%", height: "auto", display: "block" }}
              />
            </div>

            <div style={{ marginTop: "40px" }}>
              <HeroQuote inline lang="ar" />
            </div>
          </div>
        </section>

        <HomeOffers lang="ar" />

        {/* Stats */}
        <section style={{ backgroundColor: "#F3F5F8", padding: "48px 0", borderBottom: "1px solid #E3E8EE" }}>
          <div className="container rg-4" style={{ display: "grid", gap: "32px", textAlign: "center" }}>
            {stats.map((stat) => (
              <div key={stat.label}>
                <div dir="ltr" style={{ fontSize: "36px", fontWeight: "700", color: "#8F6F25", lineHeight: "1", marginBottom: "8px" }}>{stat.number}</div>
                <div style={{ fontSize: "15px", color: "#5B6577", fontWeight: "500" }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Fleet */}
        <section className="section-padding" style={{ backgroundColor: "#ffffff" }}>
          <div className="container">
            <div style={{ textAlign: "center", marginBottom: "48px" }}>
              <h2 style={{ marginBottom: "14px" }}>اختر السيارة المناسبة لرحلتك</h2>
              <p style={{ fontSize: "17px", color: "#5B6577" }}>اختر السيارة النظيفة والمكيفة بالكامل التي تناسب حجم مجموعتك.</p>
            </div>
            <div className="rg-3" style={{ display: "grid", gap: "28px" }}>
              {fleet.slice(0, 3).map((car) => <VehicleBox key={car.name} car={car} />)}
            </div>
            <div className="rg-2" style={{ display: "grid", gap: "28px", maxWidth: "760px", margin: "28px auto 0" }}>
              {fleet.slice(3).map((car) => <VehicleBox key={car.name} car={car} />)}
            </div>
          </div>
        </section>

        {/* Trust */}
        <section className="section-padding" style={{ backgroundColor: "#ffffff", borderTop: "1px solid #E3E8EE" }}>
          <div className="container">
            <div style={{ textAlign: "center", marginBottom: "48px" }}>
              <h2 style={{ marginBottom: "14px" }}>لماذا يختار المسافرون سعودية كابس</h2>
              <p style={{ fontSize: "17px", color: "#5B6577", maxWidth: "600px", margin: "0 auto", lineHeight: 1.9 }}>
                نجمع بين سنوات من الخبرة المحلية وأسطول حديث لنقدم لك أقصى درجات الراحة في رحلتك.
              </p>
            </div>
            <div className="rg-3" style={{ display: "grid", gap: "24px" }}>
              {trustPoints.map(({ Icon, title, desc }) => (
                <div key={title} style={{ padding: "24px", border: "1px solid #E3E8EE", borderRadius: "8px", backgroundColor: "#F3F5F8" }}>
                  <div style={{ width: "40px", height: "40px", backgroundColor: "#F3E9D2", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "16px" }}>
                    <Icon size={20} color="#C6A15B" />
                  </div>
                  <h3 style={{ fontSize: "16px", color: "#202A35", marginBottom: "8px", fontWeight: "600" }}>{title}</h3>
                  <p style={{ fontSize: "14px", color: "#5B6577", lineHeight: "1.8" }}>{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Popular routes */}
        <section className="section-padding" style={{ backgroundColor: "#F3F5F8", borderTop: "1px solid #E3E8EE", borderBottom: "1px solid #E3E8EE" }}>
          <div className="container">
            <div style={{ textAlign: "center", marginBottom: "48px" }}>
              <h2 style={{ marginBottom: "14px" }}>أشهر مسارات التوصيل الخاصة</h2>
              <p style={{ fontSize: "17px", maxWidth: "600px", margin: "0 auto", lineHeight: 1.9 }}>
                المسافة والمدة لأكثر رحلاتنا طلبًا. افتح أي مسار لتعرف النصائح وتحصل على عرض سعر ثابت عبر واتساب.
              </p>
            </div>
            <div className="rg-4" style={{ display: "grid", gap: "20px", marginBottom: "32px" }}>
              {featuredRoutes.map((r) => (
                <Link key={r.slug} href={h(`/routes/${r.slug}/`)} style={{ backgroundColor: "#fff", border: "1px solid #E3E8EE", borderRadius: "8px", padding: "22px", textDecoration: "none", display: "block" }}>
                  <h3 style={{ fontSize: "16.5px", color: "#202A35", marginBottom: "10px" }}>{routeLabel("ar", r.from, r.to)}</h3>
                  <div style={{ display: "grid", gap: "6px", fontSize: "13.5px", color: "#5B6577", marginBottom: "14px" }}>
                    <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}><MapPin size={14} color="#8F6F25" /> <ArUnits text={r.distance} /></span>
                    <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}><Clock size={14} color="#8F6F25" /> <ArUnits text={r.duration} /></span>
                  </div>
                  <span style={{ fontSize: "14px", color: "#8F6F25", fontWeight: 600, display: "inline-flex", alignItems: "center", gap: "4px" }}>
                    اطلب عرض سعر <ArrowLeft size={14} />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Airport transfers */}
        <section className="section-padding" style={{ backgroundColor: "#ffffff" }}>
          <div className="container">
            <div style={{ textAlign: "center", marginBottom: "48px" }}>
              <h2 style={{ marginBottom: "14px" }}>التوصيل الخاص من المطارات في المملكة</h2>
              <p style={{ fontSize: "17px", color: "#5B6577", maxWidth: "700px", margin: "0 auto", lineHeight: 1.9 }}>
                وصلت إلى المملكة؟ احجز توصيلًا خاصًا من المطار بمركبة وسائق مخصصين. نوفر توصيلًا من الباب إلى الباب
                من مطارات جدة والمدينة المنورة وغيرها من المطارات الرئيسية إلى الفنادق والوجهات في أنحاء المملكة.
              </p>
            </div>
            <div className="rg-4" style={{ display: "grid", gap: "20px" }}>
              {airports.map(({ Icon, name, href }) => (
                <Link key={name} href={h(href)} style={{ backgroundColor: "#F3F5F8", border: "1px solid #E3E8EE", borderRadius: "8px", padding: "24px 20px", textAlign: "center", ...cardLink }}>
                  <div style={{ width: "44px", height: "44px", backgroundColor: "#F3E9D2", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 14px" }}>
                    <Icon size={22} color="#C6A15B" />
                  </div>
                  <h3 style={{ fontSize: "15px", color: "#202A35", marginBottom: "10px" }}>{name}</h3>
                  <span style={{ fontSize: "13px", color: "#8F6F25", fontWeight: "500" }}>عرض التفاصيل ←</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Umrah services */}
        <section className="section-padding" style={{ backgroundColor: "#F3F5F8", borderTop: "1px solid #E3E8EE", borderBottom: "1px solid #E3E8EE" }}>
          <div className="container">
            <div style={{ textAlign: "center", marginBottom: "48px" }}>
              <h2 style={{ marginBottom: "14px" }}>خدمات النقل للعمرة</h2>
              <p style={{ fontSize: "17px", color: "#5B6577" }}>كل ما تحتاجه رحلة العمرة في مكان واحد.</p>
            </div>
            <div className="rg-3" style={{ display: "grid", gap: "20px" }}>
              {umrahServices.map(({ title, desc, href }) => (
                <Link key={title} href={h(href)} style={{ backgroundColor: "#fff", border: "1px solid #E3E8EE", borderRadius: "8px", padding: "24px", ...cardLink }}>
                  <h3 style={{ fontSize: "16px", color: "#202A35", marginBottom: "8px" }}>{title}</h3>
                  <p style={{ fontSize: "14px", color: "#5B6577", marginBottom: "14px", lineHeight: 1.8 }}>{desc}</p>
                  <span style={{ fontSize: "14px", color: "#8F6F25", fontWeight: "500", display: "flex", alignItems: "center", gap: "4px" }}>
                    اعرف المزيد <ArrowLeft size={14} />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Why */}
        <section className="section-padding" style={{ backgroundColor: "#F3F5F8", borderTop: "1px solid #E3E8EE", borderBottom: "1px solid #E3E8EE" }}>
          <div className="container">
            <div style={{ textAlign: "center", marginBottom: "48px" }}>
              <h2 style={{ marginBottom: "14px" }}>لماذا تحجز مع سعودية كابس؟</h2>
            </div>
            <div className="rg-3" style={{ display: "grid", gap: "24px" }}>
              {whyUs.map(({ title, desc }) => (
                <div key={title} style={{ padding: "24px", border: "1px solid #E3E8EE", borderRadius: "8px", backgroundColor: "#fff" }}>
                  <h3 style={{ fontSize: "16px", color: "#202A35", marginBottom: "8px", fontWeight: "600" }}>{title}</h3>
                  <p style={{ fontSize: "14px", color: "#5B6577", lineHeight: "1.8" }}>{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How booking works */}
        <section style={{ backgroundColor: "#ffffff", padding: "80px 0" }}>
          <div className="container">
            <div style={{ textAlign: "center", marginBottom: "50px" }}>
              <h2 style={{ marginBottom: "14px" }}>احجز سيارتك الخاصة في 3 خطوات</h2>
            </div>
            <div className="rg-3" style={{ display: "grid", gap: "30px", marginBottom: "40px" }}>
              {bookingSteps.map(({ step, title, desc }) => (
                <div key={step} style={{ backgroundColor: "#ffffff", padding: "32px", borderRadius: "8px", border: "1px solid #E3E8EE", position: "relative" }}>
                  <span dir="ltr" style={{ position: "absolute", top: "24px", insetInlineEnd: "24px", fontSize: "36px", fontWeight: "800", color: "rgba(181, 145, 61, 0.15)" }}>{step}</span>
                  <h3 style={{ fontSize: "18px", color: "#202A35", marginBottom: "12px" }}>{title}</h3>
                  <p style={{ fontSize: "14.5px", color: "#5B6577", lineHeight: "1.8" }}>{desc}</p>
                </div>
              ))}
            </div>
            <div style={{ textAlign: "center" }}>
              <a
                href={waUrl("السلام عليكم، أرغب في حجز سيارة أجرة خاصة")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
                style={{ display: "inline-flex", alignItems: "center", gap: "8px" }}
              >
                <WhatsAppIcon size={18} /> اطلب عرض سعر عبر واتساب
              </a>
            </div>
          </div>
        </section>

        {/* Reviews */}
        <section className="section-padding" style={{ backgroundColor: "#F3F5F8", borderTop: "1px solid #E3E8EE", borderBottom: "1px solid #E3E8EE" }}>
          <div className="container">
            <div style={{ textAlign: "center", marginBottom: "48px" }}>
              <h2 style={{ marginBottom: "14px" }}>ماذا يقول عملاؤنا عن خدماتنا</h2>
              <p style={{ fontSize: "17px", color: "#5B6577" }}>اقرأ آراء المعتمرين الذين سافروا مع سعودية كابس.</p>
            </div>
            <div className="rg-3" style={{ display: "grid", gap: "28px" }}>
              {testimonials.map(({ name, country, text, stars }) => (
                <div key={name} style={{ backgroundColor: "#ffffff", padding: "32px", borderRadius: "8px", border: "1px solid #E3E8EE" }}>
                  <div style={{ display: "flex", gap: "2px", marginBottom: "16px" }}>
                    {Array.from({ length: stars }).map((_, i) => <Star key={i} size={16} color="#D1B969" fill="#D1B969" />)}
                  </div>
                  <p style={{ fontSize: "14.5px", color: "#202A35", lineHeight: "1.9", marginBottom: "20px" }}>&ldquo;{text}&rdquo;</p>
                  <div>
                    <strong dir="ltr" style={{ display: "block", fontSize: "15px", color: "#202A35", textAlign: "start" }}>{name}</strong>
                    <span style={{ fontSize: "12.5px", color: "#5B6577" }}>{country}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Guides */}
        <section className="section-padding" style={{ backgroundColor: "#ffffff" }}>
          <div className="container">
            <div style={{ textAlign: "center", marginBottom: "48px" }}>
              <h2 style={{ marginBottom: "14px" }}>أدلة السفر للعمرة</h2>
              <p style={{ fontSize: "17px", color: "#5B6577" }}>توصيات وإرشادات مفيدة للتحضير لرحلتك.</p>
            </div>
            <div className="rg-3" style={{ display: "grid", gap: "28px" }}>
              {tips.map(({ title, category, readTime, desc }) => (
                <div key={title} style={{ border: "1px solid #E3E8EE", borderRadius: "8px", overflow: "hidden", display: "flex", flexDirection: "column", backgroundColor: "#ffffff" }}>
                  <div style={{ padding: "24px", display: "flex", flexDirection: "column", flex: 1 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12px", fontWeight: "600", color: "#8F6F25", marginBottom: "10px" }}>
                      <span>{category}</span>
                      <span style={{ color: "#5B6577" }}>{readTime}</span>
                    </div>
                    <h3 style={{ fontSize: "18px", color: "#202A35", marginBottom: "10px", fontWeight: "600", lineHeight: "1.6" }}>{title}</h3>
                    <p style={{ fontSize: "14px", color: "#5B6577", lineHeight: "1.9", marginBottom: "20px", flex: 1 }}>{desc}</p>
                    <a href={waUrl(`السلام عليكم، أرغب في معرفة المزيد عن: ${title}`)} target="_blank" rel="noopener noreferrer" style={{ fontSize: "13.5px", color: "#25D366", fontWeight: "600", display: "inline-flex", alignItems: "center", gap: "4px", textDecoration: "none" }}>
                      <WhatsAppIcon size={14} /> اسأل عبر واتساب <ArrowLeft size={14} />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="section-padding" style={{ backgroundColor: "#F3F5F8", borderTop: "1px solid #E3E8EE" }}>
          <div className="container faq-container" style={{ maxWidth: "800px" }}>
            <div style={{ textAlign: "center", marginBottom: "48px" }}>
              <h2 style={{ marginBottom: "14px" }}>الأسئلة الشائعة</h2>
              <p style={{ fontSize: "17px", color: "#5B6577" }}>إجابات سريعة عن خدماتنا لنقل المعتمرين والمسافرين.</p>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              {faqs.map(({ q, a, related }) => (
                <details key={q} style={{ border: "1px solid #E3E8EE", borderRadius: "8px", backgroundColor: "#ffffff" }}>
                  <summary style={{ padding: "20px 24px", fontSize: "16px", fontWeight: "600", color: "#202A35", cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center", listStyle: "none", gap: "12px" }}>
                    <span>{q}</span>
                    <span style={{ fontSize: "20px", color: "#8F6F25" }}>+</span>
                  </summary>
                  <p style={{ padding: "0 24px 24px", fontSize: "14.5px", color: "#5B6577", lineHeight: "1.9" }}>
                    {a}
                    {related && (
                      <>
                        {" "}
                        <Link href={h(related.href)} style={gold}>
                          {related.label} <ArrowLeft size={12} style={{ display: "inline" }} />
                        </Link>
                      </>
                    )}
                  </p>
                </details>
              ))}
            </div>
            <p style={{ textAlign: "center", marginTop: "28px" }}>
              <Link href="/ar/faq/" style={gold}>كل الأسئلة الشائعة ←</Link>
            </p>
          </div>
        </section>

        {/* Final CTA */}
        <section style={{ background: "var(--brand-gradient)", padding: "64px 0" }}>
          <div className="container" style={{ textAlign: "center" }}>
            <h2 style={{ color: "#fff", marginBottom: "16px" }}>جاهز لحجز سيارتك الخاصة في السعودية؟</h2>
            <p style={{ color: "rgba(255,255,255,0.88)", fontSize: "17px", maxWidth: "600px", margin: "0 auto 32px", lineHeight: "1.9" }}>
              أخبرنا بموقع الانطلاق والوجهة وتاريخ السفر وعدد الركاب. سنساعدك على اختيار السيارة المناسبة ونقدم لك عرض سعر واضحًا.
            </p>
            <a
              href={waUrl("السلام عليكم، أرغب في حجز سيارة أجرة خاصة")}
              target="_blank"
              rel="noopener noreferrer"
              style={{ display: "inline-flex", alignItems: "center", gap: "8px", backgroundColor: "#fff", color: "#8F6F25", fontSize: "16px", fontWeight: "700", padding: "14px 40px", borderRadius: "42px", textDecoration: "none" }}
            >
              <WhatsAppIcon size={18} /> اطلب عرض سعر عبر واتساب
            </a>
            <p style={{ marginTop: "20px" }}>
              <a href="#book" style={{ color: "rgba(255,255,255,0.8)", fontSize: "14px", textDecoration: "underline" }}>
                أو املأ نموذج الحجز السريع أدناه
              </a>
            </p>
          </div>
        </section>

        <div id="book" style={{ backgroundColor: "#ffffff" }}>
          <Suspense fallback={null}>
            <BookingForm lang="ar" />
          </Suspense>
        </div>
      </main>
      <Footer />
      <style>{`
        details summary::-webkit-details-marker { display: none; }
      `}</style>
    </>
  );
}
