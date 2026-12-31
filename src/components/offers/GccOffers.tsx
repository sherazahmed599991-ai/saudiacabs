import Image from "next/image";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { waUrl } from "@/lib/contact";

/**
 * "Special GCC Transfer Offers" on the homepage. Same look as the Madinah offers
 * (it reuses the .offer-home / .offer-card / .offer-price styles). No prices are
 * shown: every GCC journey is quoted individually on WhatsApp.
 * To take it down, remove <GccOffers /> from app/page.tsx.
 */

const FLAG_PROPS = { width: 30, height: 20, viewBox: "0 0 30 20", "aria-hidden": true, focusable: false } as const;

function UaeFlag() {
  return (
    <svg {...FLAG_PROPS}>
      <rect width="30" height="20" fill="#fff" />
      <rect width="30" height="6.67" fill="#00732F" />
      <rect y="13.33" width="30" height="6.67" fill="#000" />
      <rect width="7.5" height="20" fill="#CE1126" />
      <rect x=".5" y=".5" width="29" height="19" fill="none" stroke="rgba(0,0,0,.18)" />
    </svg>
  );
}
function QatarFlag() {
  // Maroon field with a white serrated hoist (9 points).
  const zig = Array.from({ length: 9 }, (_, i) => `12,${(20 / 9) * i + 20 / 18} 9,${(20 / 9) * (i + 1)}`).join(" ");
  return (
    <svg {...FLAG_PROPS}>
      <rect width="30" height="20" fill="#8A1538" />
      <polygon fill="#fff" points={`0,0 9,0 ${zig} 0,20`} />
      <rect x=".5" y=".5" width="29" height="19" fill="none" stroke="rgba(0,0,0,.18)" />
    </svg>
  );
}
function BahrainFlag() {
  // Red field with a white serrated hoist (5 points).
  const zig = Array.from({ length: 5 }, (_, i) => `11,${4 * i + 2} 8,${4 * (i + 1)}`).join(" ");
  return (
    <svg {...FLAG_PROPS}>
      <rect width="30" height="20" fill="#CE1126" />
      <polygon fill="#fff" points={`0,0 8,0 ${zig} 0,20`} />
      <rect x=".5" y=".5" width="29" height="19" fill="none" stroke="rgba(0,0,0,.18)" />
    </svg>
  );
}
function KuwaitFlag() {
  return (
    <svg {...FLAG_PROPS}>
      <rect width="30" height="6.67" fill="#007A3D" />
      <rect y="6.67" width="30" height="6.67" fill="#fff" />
      <rect y="13.33" width="30" height="6.67" fill="#CE1126" />
      <polygon fill="#000" points="0,0 7.5,6.67 7.5,13.33 0,20" />
      <rect x=".5" y=".5" width="29" height="19" fill="none" stroke="rgba(0,0,0,.18)" />
    </svg>
  );
}

const DESTINATIONS = [
  { key: "uae", name: "UAE", flagName: "United Arab Emirates", Flag: UaeFlag },
  { key: "qatar", name: "Qatar", flagName: "Qatar", Flag: QatarFlag },
  { key: "bahrain", name: "Bahrain", flagName: "Bahrain", Flag: BahrainFlag },
  { key: "kuwait", name: "Kuwait", flagName: "Kuwait", Flag: KuwaitFlag },
];

export default function GccOffers() {
  return (
    <section className="offer-home gcc-home" aria-labelledby="gcc-heading">
      <div className="container">
        <h2 id="gcc-heading">Special GCC Transfer Offers</h2>
        <p className="offer-intro">
          Planning a journey from Riyadh to a GCC country, or from a GCC country to Riyadh? Book a comfortable private transfer with Saudia Cabs. Contact us
          for a special quote for your journey.
        </p>

        <figure className="gcc-visual">
          <Image
            src="/gcc-fleet.jpg"
            alt="Ford Taurus, Chevrolet Tahoe and GMC Yukon private vehicles in front of the Riyadh skyline at dusk"
            width={1600}
            height={800}
            sizes="(max-width: 1200px) 95vw, 1152px"
          />
        </figure>

        <div className="offer-grid">
          {DESTINATIONS.map(({ key, name, flagName, Flag }) => (
            <div key={key} className="offer-card">
              <h3 className="gcc-title">
                <span className="gcc-flag" role="img" aria-label={`${flagName} flag`}>
                  <Flag />
                </span>
                Riyadh ⇄ {name}
              </h3>
              <p className="gcc-type">Private transfer</p>
              <div className="offer-prices gcc-prices">
                {[["Riyadh", name], [name, "Riyadh"]].map(([from, to]) => (
                  <a
                    key={from}
                    className="offer-price"
                    href={waUrl(`Hello Saudia Cabs, I would like a special transfer quote from ${from} to ${to}.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <strong>{from} → {to}</strong>
                    <span className="offer-book">
                      <WhatsAppIcon size={14} /> Get Special Quote
                    </span>
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
        <p className="offer-note">Every GCC journey is quoted individually. Your booking is confirmed once we approve it.</p>
      </div>
    </section>
  );
}
