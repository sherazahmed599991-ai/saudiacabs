"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarCheck, Phone } from "lucide-react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { WHATSAPP_NUMBER, waUrl } from "@/lib/contact";
import { UI, hrefFor, langFromPath } from "@/lib/i18n";

/** Phones only: Call / WhatsApp / Book, fixed to the bottom of every public page.
    Styles are in globals.css (.m-bar). It hides while a form field is focused. */
export default function MobileActionBar() {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return null;

  const lang = langFromPath(pathname);
  const t = UI[lang];
  const bookHref = hrefFor(lang, "/book-online/");
  const onBookingPage = pathname.replace(/\/$/, "") === bookHref.replace(/\/$/, "");

  return (
    <nav className="m-bar" dir={lang === "ar" ? "rtl" : "ltr"} lang={lang} aria-label={lang === "ar" ? "تواصل واحجز" : "Contact and book"}>
      <a href={`tel:+${WHATSAPP_NUMBER}`} className="m-bar-call">
        <Phone size={19} aria-hidden="true" /> {t.callUs}
      </a>
      <a href={waUrl(t.floatMessage)} target="_blank" rel="noopener noreferrer" className="m-bar-wa">
        <WhatsAppIcon size={21} /> {t.whatsapp}
      </a>
      {!onBookingPage && (
        <Link href={bookHref} className="m-bar-book">
          <CalendarCheck size={19} aria-hidden="true" /> {t.bookOnline}
        </Link>
      )}
    </nav>
  );
}
