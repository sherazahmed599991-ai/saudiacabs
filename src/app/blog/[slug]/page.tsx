import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { waUrl } from "@/lib/contact";
import { blogPosts, getPostBySlug, getRelatedPosts } from "@/lib/blog-data";
import RichText from "@/components/blog/RichText";
import { ArticleSchema, BreadcrumbSchema, FAQSchema } from "@/components/JsonLd";
import { buildMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};

  // The layout template adds " | Saudia Cabs" (14 chars). Titles that would
  // run past ~60 characters with it keep their own title and skip the suffix.
  const fitsWithBrand = post.title.length <= 46;

  const meta = buildMetadata({
    title: post.title,
    absoluteTitle: fitsWithBrand ? undefined : post.title,
    description: post.metaDescription,
    keywords: post.keywords,
    path: `/blog/${post.slug}/`,
    type: "article",
  });

  return {
    ...meta,
    openGraph: { ...meta.openGraph, type: "article", publishedTime: post.publishDate, modifiedTime: post.updated ?? post.publishDate },
  };
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
}

/** Two route links that fit the article's topic, so the closing paragraph is not the same on every post. */
function plannerLinks(slug: string): [string, string][] {
  if (/dammam/.test(slug))
    return [["Riyadh to Dammam", "/routes/riyadh-to-dammam/"], ["Dammam to Riyadh", "/routes/dammam-to-riyadh/"]];
  if (slug === "riyadh-to-makkah-transfer-guide")
    return [["Riyadh to Makkah", "/routes/riyadh-to-makkah/"], ["Riyadh to Madinah", "/routes/riyadh-to-madinah/"]];
  if (/riyadh|dubai|doha|qatar|abu-dhabi|dammam|long-distance/.test(slug))
    return [["Riyadh Airport taxi", "/services/airport-transfer/riyadh/"], ["Riyadh to Jeddah", "/routes/riyadh-to-jeddah/"]];
  if (/madinah|medina|miqat|quba|uhud/.test(slug) && !/makkah-to-madinah|makkah-madinah/.test(slug))
    return [["Madinah Airport taxi", "/services/airport-transfer/madinah/"], ["Jeddah to Madinah", "/routes/jeddah-to-madinah/"]];
  return [["Jeddah Airport to Makkah", "/routes/jeddah-airport-to-makkah/"], ["Makkah to Madinah", "/routes/makkah-to-madinah/"]];
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const related = getRelatedPosts(post);

  return (
    <>
      <ArticleSchema title={post.title} description={post.metaDescription} url={`/blog/${post.slug}/`} datePublished={post.publishDate} dateModified={post.updated} image={post.image?.src} />
      {post.faqs && post.faqs.length > 0 && <FAQSchema faqs={post.faqs} />}
      <BreadcrumbSchema items={[{ name: "Home", url: "/" }, { name: "Blog", url: "/blog/" }, { name: post.title, url: `/blog/${post.slug}/` }]} />
      <Header />
      <main id="main-content">
        <section style={{ background: "var(--brand-gradient)", padding: "56px 0 48px" }}>
          <div className="container" style={{ maxWidth: "760px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "16px", flexWrap: "wrap" }}>
              <Link href="/" style={{ color: "rgba(255,255,255,0.7)", fontSize: "13px", textDecoration: "none" }}>Home</Link>
              <span style={{ color: "rgba(255,255,255,0.5)", fontSize: "13px" }}>/</span>
              <Link href="/blog/" style={{ color: "rgba(255,255,255,0.7)", fontSize: "13px", textDecoration: "none" }}>Blog</Link>
              <span style={{ color: "rgba(255,255,255,0.5)", fontSize: "13px" }}>/</span>
              <span style={{ color: "#fff", fontSize: "13px" }}>{post.category}</span>
            </div>
            <span style={{ display: "inline-block", backgroundColor: "rgba(255,255,255,0.15)", color: "#AEB2E6", fontSize: "12px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.5px", padding: "4px 10px", borderRadius: "20px", marginBottom: "16px" }}>
              {post.category}
            </span>
            <h1 style={{ color: "#fff", fontSize: "36px", fontWeight: "700", marginBottom: "18px", lineHeight: "1.3" }}>{post.title}</h1>
            <div style={{ display: "flex", alignItems: "center", gap: "20px", fontSize: "13.5px", color: "rgba(255,255,255,0.75)" }}>
              <span style={{ display: "flex", alignItems: "center", gap: "6px" }}><Calendar size={14} /> {formatDate(post.publishDate)}</span>
              <span style={{ display: "flex", alignItems: "center", gap: "6px" }}><Clock size={14} /> {post.readTime}</span>
              {post.updated && <span>Updated {formatDate(post.updated)}</span>}
            </div>
          </div>
        </section>

        <section className="section-padding">
          <div className="container" style={{ maxWidth: "760px" }}>
            {post.image && (
              <figure style={{ margin: "0 0 30px" }}>
                <div style={{ position: "relative", width: "100%", aspectRatio: "16 / 9", borderRadius: "8px", overflow: "hidden", backgroundColor: "#F6F7F9" }}>
                  <Image src={post.image.src} alt={post.image.alt} fill priority sizes="(max-width: 800px) 100vw, 760px" style={{ objectFit: post.image.fit ?? "cover" }} />
                </div>
              </figure>
            )}
            <RichText blocks={post.content} />

            {post.faqs && post.faqs.length > 0 && (
              <section aria-labelledby="faq-h2" style={{ marginTop: "40px" }}>
                <h2 id="faq-h2" style={{ fontSize: "24px", fontWeight: 700, color: "#14141A", marginBottom: "18px" }}>Frequently Asked Questions</h2>
                {post.faqs.map((f) => (
                  <div key={f.q} style={{ marginBottom: "20px", paddingBottom: "20px", borderBottom: "1px solid #E7E9EE" }}>
                    <h3 style={{ fontSize: "17px", color: "#14141A", marginBottom: "8px" }}>{f.q}</h3>
                    <p style={{ fontSize: "15.5px", lineHeight: 1.75, color: "#14141A" }}>{f.a}</p>
                  </div>
                ))}
              </section>
            )}

            <p style={{ fontSize: "15px", marginTop: "28px" }}>
              Planning your own transfer? See the popular{" "}
              <Link href={plannerLinks(post.slug)[0][1]} style={{ color: "#1E73BE", fontWeight: 600, textDecoration: "underline" }}>{plannerLinks(post.slug)[0][0]}</Link> and{" "}
              <Link href={plannerLinks(post.slug)[1][1]} style={{ color: "#1E73BE", fontWeight: 600, textDecoration: "underline" }}>{plannerLinks(post.slug)[1][0]}</Link> routes, compare{" "}
              <Link href="/fleet/" style={{ color: "#1E73BE", fontWeight: 600, textDecoration: "underline" }}>vehicles</Link> and <Link href="/pricing/" style={{ color: "#1E73BE", fontWeight: 600, textDecoration: "underline" }}>starting prices</Link>, or read our{" "}
              <Link href="/faq/" style={{ color: "#1E73BE", fontWeight: 600, textDecoration: "underline" }}>FAQ</Link>.
            </p>

            {post.relatedServices.length > 0 && (
              <div style={{ backgroundColor: "#F6F7F9", border: "1px solid #E7E9EE", borderRadius: "8px", padding: "24px 28px", marginTop: "20px", marginBottom: "8px" }}>
                <h3 style={{ fontSize: "15px", color: "#14141A", marginBottom: "12px" }}>Related Services</h3>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
                  {post.relatedServices.map((s) => (
                    <Link key={s.href} href={s.href} style={{ display: "inline-flex", alignItems: "center", gap: "6px", backgroundColor: "#fff", border: "1px solid #E7E9EE", color: "#1E73BE", fontSize: "13.5px", fontWeight: 600, padding: "8px 16px", borderRadius: "20px", textDecoration: "none" }}>
                      {s.label} <ArrowRight size={13} />
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        {related.length > 0 && (
          <section style={{ backgroundColor: "#F6F7F9", borderTop: "1px solid #E7E9EE", padding: "56px 0" }}>
            <div className="container">
              <h2 style={{ marginBottom: "28px", fontSize: "22px" }}>Related Reading</h2>
              <div className="rg-3" style={{ display: "grid", gap: "24px" }}>
                {related.map((r) => (
                  <Link
                    key={r.slug}
                    href={`/blog/${r.slug}/`}
                    style={{ display: "flex", flexDirection: "column", backgroundColor: "#fff", border: "1px solid #E7E9EE", borderRadius: "8px", padding: "22px", textDecoration: "none" }}
                  >
                    <span className="blog-badge" style={{ fontSize: "11.5px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.5px", color: "#1E73BE", marginBottom: "8px" }}>{r.category}</span>
                    <h3 style={{ fontSize: "16px", color: "#14141A", marginBottom: "8px", lineHeight: "1.4" }}>{r.title}</h3>
                    <span style={{ display: "flex", alignItems: "center", gap: "6px", color: "#1E73BE", fontSize: "13px", fontWeight: 600, marginTop: "auto" }}>
                      Read Guide <ArrowRight size={12} />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        <section style={{ padding: "56px 0", textAlign: "center" }}>
          <div className="container">
            <h2 style={{ marginBottom: "16px" }}>Ready to Book Your Ride?</h2>
            <p style={{ fontSize: "17px", color: "#5B6472", marginBottom: "32px" }}>Submit your trip details and contact us for booking confirmation.</p>
            <div style={{ display: "flex", gap: "14px", justifyContent: "center", flexWrap: "wrap" }}>
              <a href={waUrl(post.whatsappText ?? "Salam, I want to book a private taxi in Saudi Arabia")} target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
                <WhatsAppIcon size={18} /> Book on WhatsApp
              </a>
              <Link href="/book-online/" style={{ display: "inline-flex", alignItems: "center", gap: "8px", backgroundColor: "#16866B", color: "#fff", fontSize: "16px", fontWeight: "600", padding: "14px 36px", borderRadius: "42px", textDecoration: "none" }}>
                Book Online <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
