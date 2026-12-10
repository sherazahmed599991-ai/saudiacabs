import Link from "next/link";

const destinations = [
  ["QA", "Riyadh to Doha"],
  ["BH", "Bahrain"],
  ["AE", "UAE"],
];

/** Homepage announcement inside the hero, under the booking buttons. To take it down, remove <AlertBanner /> from app/page.tsx. */
export default function AlertBanner() {
  return (
    <aside className="alert-banner" aria-label="Travel announcement">
      <div className="container alert-banner-inner">
        <div>
          <p className="alert-banner-title">TRAVEL PLANS FROM RIYADH? NO PROBLEM — WE&apos;VE GOT YOUR BACK!</p>
          <p className="alert-banner-text">Reliable private transportation and travel solutions. Book your journey with Saudiacabs.</p>
          <ul className="alert-banner-places" aria-label="Destinations">
            {destinations.map(([code, name]) => (
              <li key={code}>
                <span aria-hidden="true">{code}</span> {name}
              </li>
            ))}
          </ul>
        </div>
        <Link href="/book-online/" className="btn-gold-solid alert-banner-btn">
          BOOK YOUR JOURNEY NOW
        </Link>
      </div>
    </aside>
  );
}
