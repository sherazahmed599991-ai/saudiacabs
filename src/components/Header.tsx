"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, ChevronDown, Languages } from "lucide-react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { locations } from "@/lib/locations";
import { routes } from "@/lib/routes";
import { PHONE_DISPLAY, waUrl } from "@/lib/contact";
import { UI, hrefFor, langFromPath, placeLabel, routeLabel, switchTarget, type Lang } from "@/lib/i18n";

type NavItem = { label: string; href: string };
type NavMenu = { label: string; items: NavItem[]; viewAll: NavItem };

function buildMenus(lang: Lang): NavMenu[] {
  const t = UI[lang];
  const h = (p: string) => hrefFor(lang, p);
  return [
    {
      label: t.services,
      items: [
        { label: t.airportTransfer, href: h("/services/airport-transfer/") },
        { label: t.ziyaratTours, href: h("/services/ziyarat-tours/") },
        { label: t.makkahMadinah, href: h("/services/makkah-madinah-transfer/") },
        { label: t.miqat, href: h("/services/miqat-transfer/") },
        { label: t.group, href: h("/services/group-packages/") },
        { label: t.fleet, href: h("/fleet/") },
      ],
      viewAll: { label: t.allServices, href: h("/services/") },
    },
    {
      label: t.locations,
      items: locations.map((l) => ({ label: placeLabel(lang, l.name), href: h(`/locations/${l.slug}/`) })),
      viewAll: { label: t.allLocations, href: h("/locations/") },
    },
    {
      label: t.routes,
      items: routes.slice(0, 7).map((r) => ({ label: routeLabel(lang, r.from, r.to), href: h(`/routes/${r.slug}/`) })),
      viewAll: { label: t.allRoutes, href: h("/routes/") },
    },
    {
      label: t.company,
      items: [
        { label: t.about, href: h("/about/") },
        { label: t.blog, href: h("/blog/") },
        { label: t.faq, href: h("/faq/") },
        { label: t.partners, href: h("/partners/") },
        { label: t.contact, href: h("/contact/") },
      ],
      viewAll: { label: t.bookOnline, href: h("/book-online/") },
    },
  ];
}

const linkStyle = {
  fontSize: "15px",
  fontWeight: 500,
  padding: "8px 14px",
  borderRadius: "4px",
  textDecoration: "none",
  display: "inline-flex",
  alignItems: "center",
  gap: "4px",
  background: "none",
  border: "none",
  cursor: "pointer",
  fontFamily: "inherit",
} as const;

const GOLD = "linear-gradient(135deg, #2D86D4 0%, #1E73BE 55%, #14248F 100%)";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileSection, setMobileSection] = useState<string | null>(null);
  const pathname = usePathname();
  const navRef = useRef<HTMLElement>(null);

  const lang = langFromPath(pathname);
  const t = UI[lang];
  const menus = buildMenus(lang);
  const homeHref = hrefFor(lang, "/");
  const bookHref = hrefFor(lang, "/book-online/");
  const pricingHref = hrefFor(lang, "/pricing/");
  const sw = switchTarget(pathname);

  // Close menus whenever the page changes (reset during render, not in an effect).
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpenMenu(null);
    setMobileOpen(false);
    setMobileSection(null);
  }

  // Close the open dropdown on outside click or Escape.
  useEffect(() => {
    if (!openMenu) return;
    const onClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpenMenu(null);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenMenu(null);
    };
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [openMenu]);

  const isActive = (href: string) => pathname === href || pathname === href.replace(/\/$/, "");
  const sectionActive = (m: NavMenu) =>
    [...m.items, m.viewAll].some((i) => pathname.startsWith(i.href) && i.href !== "/" && i.href !== "/ar/");

  const switcher = (style: React.CSSProperties) => (
    <Link
      href={sw.href}
      hrefLang={sw.lang}
      lang={sw.lang}
      title={t.switchTitle}
      aria-label={t.switchTitle}
      style={{ display: "inline-flex", alignItems: "center", gap: "6px", textDecoration: "none", fontWeight: 600, borderRadius: "42px", border: "1px solid rgba(255,255,255,0.55)", color: "#fff", ...style }}
    >
      <Languages size={15} /> {t.switchLabel}
    </Link>
  );

  return (
    <header style={{ position: "sticky", top: 0, zIndex: 100, boxShadow: "0 2px 4px rgba(0,0,0,0.15)" }}>
      {/* Top bar */}
      <div className="hidden-mobile" style={{ backgroundColor: "#00008B", color: "#EEF1FF", fontSize: "13px" }}>
        <div className="container" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", height: "32px" }}>
          <span>{t.topBar}</span>
          <a href="tel:+966598947503" dir="ltr" style={{ color: "#EEF1FF" }}>{PHONE_DISPLAY}</a>
        </div>
      </div>

      <div style={{ backgroundColor: "#00008B", borderBottom: "1px solid #00008B" }}>
        <div className="container" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: "64px" }}>
          {/* Logo */}
          <Link href={homeHref} style={{ display: "flex", alignItems: "center", gap: "10px", textDecoration: "none" }}>
            <div style={{ position: "relative", width: "40px", height: "40px", borderRadius: "50%", overflow: "hidden", flexShrink: 0, border: "1px solid rgba(255,255,255,0.25)" }}>
              <Image src="/logo.jpeg" alt="Saudia Cabs logo" fill style={{ objectFit: "cover" }} sizes="40px" priority />
            </div>
            <span dir="ltr" style={{ fontSize: "20px", fontWeight: 700, color: "#FFFFFF" }}>
              Saudia <span style={{ color: "#AEB2E6" }}>Cabs</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav ref={navRef} aria-label="Main" className="hidden-mobile" style={{ display: "flex", alignItems: "center", gap: "2px" }}>
            <Link
              href={homeHref}
              aria-current={isActive(homeHref) ? "page" : undefined}
              style={{ ...linkStyle, color: isActive(homeHref) ? "#AEB2E6" : "#EEF1FF" }}
            >
              {t.home}
            </Link>

            <Link
              href={pricingHref}
              aria-current={isActive(pricingHref) ? "page" : undefined}
              style={{ ...linkStyle, color: isActive(pricingHref) ? "#AEB2E6" : "#EEF1FF" }}
            >
              {t.pricing}
            </Link>

            {menus.map((m) => {
              const open = openMenu === m.label;
              const active = sectionActive(m);
              return (
                <div
                  key={m.label}
                  style={{ position: "relative" }}
                  onMouseEnter={() => setOpenMenu(m.label)}
                  onMouseLeave={() => setOpenMenu((cur) => (cur === m.label ? null : cur))}
                >
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-haspopup="true"
                    onClick={() => setOpenMenu(open ? null : m.label)}
                    style={{ ...linkStyle, color: active || open ? "#AEB2E6" : "#EEF1FF", backgroundColor: open ? "rgba(255,255,255,0.08)" : "transparent" }}
                  >
                    {m.label}
                    <ChevronDown size={14} style={{ transform: open ? "rotate(180deg)" : "none", transition: "transform 0.15s" }} />
                  </button>
                  {open && (
                    <div
                      role="menu"
                      style={{
                        position: "absolute",
                        top: "100%",
                        insetInlineStart: 0,
                        minWidth: "230px",
                        backgroundColor: "#fff",
                        border: "1px solid #E7E9EE",
                        borderRadius: "8px",
                        boxShadow: "0 12px 28px rgba(0,0,0,0.18)",
                        padding: "8px",
                        zIndex: 120,
                      }}
                    >
                      {m.items.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          role="menuitem"
                          style={{ display: "block", padding: "9px 12px", fontSize: "14.5px", color: "#14141A", borderRadius: "4px", textDecoration: "none" }}
                        >
                          {item.label}
                        </Link>
                      ))}
                      <Link
                        href={m.viewAll.href}
                        role="menuitem"
                        style={{ display: "block", padding: "10px 12px", marginTop: "4px", borderTop: "1px solid #E7E9EE", fontSize: "14.5px", fontWeight: 600, color: "#1E73BE", textDecoration: "none" }}
                      >
                        {m.viewAll.label} {lang === "ar" ? "←" : "→"}
                      </Link>
                    </div>
                  )}
                </div>
              );
            })}

            {switcher({ padding: "6px 12px", fontSize: "13.5px", marginInlineStart: "8px" })}
            <Link
              href={bookHref}
              style={{ ...linkStyle, background: GOLD, color: "#ffffff", fontWeight: 700, padding: "9px 16px", borderRadius: "42px", marginInlineStart: "8px" }}
            >
              {t.getQuote}
            </Link>
            <a
              href={waUrl()}
              target="_blank"
              rel="noopener noreferrer"
              style={{ ...linkStyle, backgroundColor: "#16866B", color: "#fff", padding: "9px 16px", borderRadius: "42px", marginInlineStart: "4px", fontSize: "14px" }}
            >
              <WhatsAppIcon size={16} /> {t.whatsapp}
            </a>
          </nav>

          {/* Mobile: language switch + hamburger */}
          <div className="show-mobile" style={{ display: "none", alignItems: "center", gap: "6px" }}>
            {switcher({ padding: "0 12px", minHeight: "44px", fontSize: "13.5px" })}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? t.closeMenu : t.openMenu}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              style={{ background: "none", border: "none", cursor: "pointer", width: "44px", height: "44px", display: "inline-flex", alignItems: "center", justifyContent: "center", color: "#FFFFFF" }}
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div id="mobile-menu" style={{ backgroundColor: "#00008B", borderTop: "1px solid #00008B", padding: "8px 24px 20px", maxHeight: "calc(100dvh - 64px)", overflowY: "auto" }}>
            <Link
              href={homeHref}
              aria-current={isActive(homeHref) ? "page" : undefined}
              style={{ display: "block", fontSize: "16px", fontWeight: 500, color: isActive(homeHref) ? "#AEB2E6" : "#FFFFFF", padding: "12px 0", borderBottom: "1px solid #3A4256", textDecoration: "none" }}
            >
              {t.home}
            </Link>

            <Link
              href={pricingHref}
              aria-current={isActive(pricingHref) ? "page" : undefined}
              style={{ display: "block", fontSize: "16px", fontWeight: 500, color: isActive(pricingHref) ? "#AEB2E6" : "#FFFFFF", padding: "12px 0", borderBottom: "1px solid #3A4256", textDecoration: "none" }}
            >
              {t.pricing}
            </Link>
            {menus.map((m) => {
              const open = mobileSection === m.label;
              return (
                <div key={m.label} style={{ borderBottom: "1px solid #14248F" }}>
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => setMobileSection(open ? null : m.label)}
                    style={{ width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center", background: "none", border: "none", color: "#FFFFFF", fontSize: "16px", fontWeight: 500, padding: "12px 0", cursor: "pointer", fontFamily: "inherit" }}
                  >
                    {m.label}
                    <ChevronDown size={18} style={{ transform: open ? "rotate(180deg)" : "none" }} />
                  </button>
                  {open && (
                    <div style={{ paddingBottom: "10px" }}>
                      {m.items.map((item) => (
                        <Link key={item.href} href={item.href} style={{ display: "block", padding: "11px 0", paddingInlineStart: "14px", fontSize: "15px", color: "#EEF1FF", textDecoration: "none" }}>
                          {item.label}
                        </Link>
                      ))}
                      <Link href={m.viewAll.href} style={{ display: "block", padding: "11px 0", paddingInlineStart: "14px", fontSize: "15px", fontWeight: 600, color: "#AEB2E6", textDecoration: "none" }}>
                        {m.viewAll.label} {lang === "ar" ? "←" : "→"}
                      </Link>
                    </div>
                  )}
                </div>
              );
            })}
            <div style={{ display: "flex", gap: "12px", marginTop: "16px" }}>
              <a href={waUrl()} target="_blank" rel="noopener noreferrer" style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: "6px", backgroundColor: "#16866B", color: "#fff", fontSize: "15px", fontWeight: 600, minHeight: "48px", padding: "11px", borderRadius: "42px", textDecoration: "none" }}>
                <WhatsAppIcon size={16} /> {t.whatsapp}
              </a>
              <a href="tel:+966598947503" style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: "6px", backgroundColor: "#16866B", color: "#fff", fontSize: "15px", fontWeight: 600, minHeight: "48px", padding: "11px", borderRadius: "42px", textDecoration: "none" }}>
                <Phone size={16} /> {t.callUs}
              </a>
            </div>
            <Link href={bookHref} style={{ display: "block", textAlign: "center", marginTop: "12px", background: GOLD, color: "#ffffff", fontSize: "15px", fontWeight: 700, padding: "12px", borderRadius: "42px", textDecoration: "none" }}>
              {t.getQuote}
            </Link>
          </div>
        )}
      </div>

      <style>{`
        @media (max-width: 900px) {
          .hidden-mobile { display: none !important; }
          .show-mobile { display: flex !important; }
        }
      `}</style>
    </header>
  );
}
