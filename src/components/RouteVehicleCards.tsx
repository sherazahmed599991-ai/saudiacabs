import Link from "next/link";
import Image from "next/image";
import { Users, Luggage } from "lucide-react";
import { getVehicle } from "@/lib/fleet";

/**
 * Vehicle cards for a route page: the real fleet photo, name, seats and luggage
 * (all read from the fleet data) plus a short line about the long road.
 */
export default function RouteVehicleCards({ slugs, blurbs, route }: { slugs: string[]; blurbs: Record<string, string>; route: string }) {
  const vehicles = slugs.map(getVehicle).filter((v): v is NonNullable<typeof v> => !!v);
  return (
    <div className="route-cars">
      {vehicles.map((v) => (
        <article key={v.slug} className="route-car">
          <div className="route-car-img">
            <Image src={v.src} alt={`${v.name} available for private ${route} transfers`} fill sizes="(max-width: 600px) 100vw, (max-width: 960px) 50vw, 25vw" style={{ objectFit: "cover" }} />
          </div>
          <div className="route-car-body">
            <h3>{v.name}</h3>
            <ul className="route-car-facts" aria-label={`${v.name} capacity`}>
              <li><Users size={15} aria-hidden="true" /> {v.seats} passengers</li>
              <li><Luggage size={15} aria-hidden="true" /> {v.luggage} bags</li>
            </ul>
            <p>{blurbs[v.slug]}</p>
            <Link href={`/fleet/${v.slug}/`}>{v.name} details</Link>
          </div>
        </article>
      ))}
    </div>
  );
}
