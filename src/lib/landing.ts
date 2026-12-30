import type { RouteSection } from "@/lib/route-content";

/** Text of one Riyadh or Dammam landing page (see components/LandingPage.tsx). */
export type Landing = {
  /** English path; the Arabic page is the same path under /ar. */
  path: string;
  /** Short name used in the breadcrumb. */
  crumb: string;
  /** Full <title>. Written out in full, without the automatic brand suffix. */
  title: string;
  description: string;
  h1: string;
  intro: string;
  /** Trip name placed in the WhatsApp message. */
  trip: string;
  /** Route pages take distance and time from routes.ts, so both languages always agree. */
  routeSlug?: string;
  /** City and airport pages. */
  city?: { name: string; serviceType: string };
  sections: RouteSection[];
  vehicleAdvice: string;
  links: { label: string; href: string }[];
  faqs: { q: string; a: string }[];
  cta: string;
};
