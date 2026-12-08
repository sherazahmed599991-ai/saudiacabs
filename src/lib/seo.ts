import type { Metadata } from "next";
import { AR_PAGES, toArPath, toEnPath } from "@/lib/i18n";

export const SITE_URL = "https://www.saudiacabs.com";
const BRAND = "Saudia Cabs";

export const OG_IMAGE = {
  url: "/og-image.jpg",
  width: 1200,
  height: 630,
  alt: "Saudia Cabs — Umrah transportation in Saudi Arabia",
};

type PageMeta = {
  /** Page title WITHOUT the brand — the root layout template appends " | Saudia Cabs". */
  title: string;
  /** Keep to ~155 characters so Google doesn't cut it off. */
  description: string;
  /** Path with leading and trailing slash, e.g. "/services/fleet/". */
  path: string;
  keywords?: string[];
  /** Use for a title that must not get the brand suffix (home page, long blog titles). */
  absoluteTitle?: string;
  type?: "website" | "article";
};

/**
 * One place that builds a page's metadata so every page gets a canonical URL,
 * the share image, and matching Open Graph / Twitter tags. Next.js replaces
 * (not merges) a parent's openGraph when a page defines its own, so pages that
 * wrote openGraph by hand were silently losing og:image.
 */
export function buildMetadata({ title, description, path, keywords, absoluteTitle, type = "website" }: PageMeta): Metadata {
  const url = `${SITE_URL}${path}`;
  const isAr = path === "/ar/" || path.startsWith("/ar/");
  const enPath = toEnPath(path);
  // hreflang pair, only for pages that exist in both languages.
  const languages = AR_PAGES.includes(enPath)
    ? { en: `${SITE_URL}${enPath}`, ar: `${SITE_URL}${toArPath(enPath)}`, "x-default": `${SITE_URL}${enPath}` }
    : undefined;
  const socialTitle = absoluteTitle ?? `${title} | ${BRAND}`;

  return {
    title: absoluteTitle ? { absolute: absoluteTitle } : title,
    description,
    ...(keywords ? { keywords } : {}),
    alternates: { canonical: url, ...(languages ? { languages } : {}) },
    openGraph: {
      type,
      url,
      siteName: BRAND,
      locale: isAr ? "ar_SA" : "en_US",
      alternateLocale: isAr ? ["en_US"] : languages ? ["ar_SA"] : undefined,
      title: socialTitle,
      description,
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [OG_IMAGE.url],
    },
  };
}
