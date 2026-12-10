import Image from "next/image";
import Link from "next/link";

/** GCC offers picture below the hero booking form. To take it down, remove <AlertBanner /> from app/page.tsx. */
export default function AlertBanner() {
  return (
    <Link href="/book-online/" className="alert-banner">
      <Image
        src="/gcc-offers-banner.jpg"
        alt="Saudia Cabs: Airport close? No worries, we got you. Special offers for our GCC clients on rides from Riyadh to UAE, Qatar, Bahrain and Kuwait. Book your ride today."
        width={1672}
        height={941}
        sizes="(max-width: 1020px) 95vw, 980px"
      />
    </Link>
  );
}
