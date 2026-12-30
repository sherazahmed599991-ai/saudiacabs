import type { MetadataRoute } from "next";
import { blogPosts } from "@/lib/blog-data";
import { locations } from "@/lib/locations";
import { routes } from "@/lib/routes";
import { fleet } from "@/lib/fleet";
import { AR_PAGES, toArPath } from "@/lib/i18n";
import { LASTMOD } from "@/lib/lastmod";

const BASE_URL = "https://www.saudiacabs.com";

// Per-page last-modified dates live in src/lib/lastmod.ts (generated from the
// real edit history of each page). Only a page missing from that list falls back
// to this older date, so a new page never claims to be newer than it is.
const LASTMOD_FALLBACK = "2026-12-08";

/** Last-modified date for a page path such as "/routes/riyadh-to-jeddah/". */
function lm(path: string): Date {
  return new Date(LASTMOD[path] ?? LASTMOD_FALLBACK);
}

export default function sitemap(): MetadataRoute.Sitemap {



  const extraEntries: MetadataRoute.Sitemap = [
    ...fleet.map((v) => ({
      url: `${BASE_URL}/fleet/${v.slug}/`,
      lastModified: lm(`/fleet/${v.slug}/`),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    { url: `${BASE_URL}/faq/`, lastModified: lm("/faq/"), changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE_URL}/partners/`, lastModified: lm("/partners/"), changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE_URL}/partners/driver-registration/`, lastModified: lm("/partners/driver-registration/"), changeFrequency: "monthly", priority: 0.5 },
    { url: `${BASE_URL}/terms-conditions/`, lastModified: lm("/terms-conditions/"), changeFrequency: "yearly", priority: 0.3 },
    { url: `${BASE_URL}/privacy-policy/`, lastModified: lm("/privacy-policy/"), changeFrequency: "yearly", priority: 0.3 },
  ];

  const placeEntries: MetadataRoute.Sitemap = [
    { url: `${BASE_URL}/locations/`, lastModified: lm("/locations/"), changeFrequency: "monthly", priority: 0.85 },
    ...locations.map((l) => ({
      url: `${BASE_URL}/locations/${l.slug}/`,
      lastModified: lm(`/locations/${l.slug}/`),
      changeFrequency: "monthly" as const,
      priority: 0.75,
    })),
    { url: `${BASE_URL}/routes/`, lastModified: lm("/routes/"), changeFrequency: "monthly", priority: 0.85 },
    ...routes.map((r) => ({
      url: `${BASE_URL}/routes/${r.slug}/`,
      lastModified: lm(`/routes/${r.slug}/`),
      changeFrequency: "monthly" as const,
      priority: 0.75,
    })),
  ];

  const blogEntries: MetadataRoute.Sitemap = [
    {
      url: `${BASE_URL}/blog/`,
      lastModified: lm("/blog/"),
      changeFrequency: "weekly",
      priority: 0.85,
    },
    ...blogPosts.map((post) => ({
      url: `${BASE_URL}/blog/${post.slug}/`,
      lastModified: lm(`/blog/${post.slug}/`),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];

  // Arabic pages, each paired with its English twin (hreflang).
  const arabicEntries: MetadataRoute.Sitemap = AR_PAGES.map((p) => ({
    url: `${BASE_URL}${toArPath(p)}`,
    lastModified: lm(toArPath(p)),
    changeFrequency: "monthly" as const,
    priority: p === "/" ? 0.9 : 0.6,
    alternates: { languages: { en: `${BASE_URL}${p}`, ar: `${BASE_URL}${toArPath(p)}` } },
  }));

  return [
    ...arabicEntries,
    ...blogEntries,
    ...placeEntries,
    ...extraEntries,
    {
      url: `${BASE_URL}/`,
      lastModified: lm("/"),
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${BASE_URL}/services/`,
      lastModified: lm("/services/"),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/services/airport-transfer/`,
      lastModified: lm("/services/airport-transfer/"),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/services/airport-transfer/jeddah/`,
      lastModified: lm("/services/airport-transfer/jeddah/"),
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${BASE_URL}/services/airport-transfer/madinah/`,
      lastModified: lm("/services/airport-transfer/madinah/"),
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${BASE_URL}/services/airport-transfer/riyadh/`,
      lastModified: lm("/services/airport-transfer/riyadh/"),
      changeFrequency: "monthly",
      priority: 0.75,
    },
    {
      url: `${BASE_URL}/services/airport-transfer/dammam/`,
      lastModified: lm("/services/airport-transfer/dammam/"),
      changeFrequency: "monthly",
      priority: 0.75,
    },
    {
      url: `${BASE_URL}/services/airport-transfer/alula/`,
      lastModified: lm("/services/airport-transfer/alula/"),
      changeFrequency: "monthly",
      priority: 0.75,
    },
    {
      url: `${BASE_URL}/services/airport-transfer/taif/`,
      lastModified: lm("/services/airport-transfer/taif/"),
      changeFrequency: "monthly",
      priority: 0.75,
    },
    {
      url: `${BASE_URL}/services/ziyarat-tours/`,
      lastModified: lm("/services/ziyarat-tours/"),
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${BASE_URL}/services/ziyarat-tours/makkah/`,
      lastModified: lm("/services/ziyarat-tours/makkah/"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/services/ziyarat-tours/madinah/`,
      lastModified: lm("/services/ziyarat-tours/madinah/"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/services/makkah-madinah-transfer/`,
      lastModified: lm("/services/makkah-madinah-transfer/"),
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${BASE_URL}/services/miqat-transfer/`,
      lastModified: lm("/services/miqat-transfer/"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/services/group-packages/`,
      lastModified: lm("/services/group-packages/"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/pricing/`,
      lastModified: lm("/pricing/"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/fleet/`,
      lastModified: lm("/fleet/"),
      changeFrequency: "monthly",
      priority: 0.75,
    },
    {
      url: `${BASE_URL}/about/`,
      lastModified: lm("/about/"),
      changeFrequency: "monthly",
      priority: 0.65,
    },
    {
      url: `${BASE_URL}/book-online/`,
      lastModified: lm("/book-online/"),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/contact/`,
      lastModified: lm("/contact/"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ];
}
