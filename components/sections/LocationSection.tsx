import { MapPin, Phone } from "lucide-react";
import { restaurant, fullAddress, whatsappNumber } from "@/data/restaurant";
import { whatsappUrl } from "@/lib/whatsapp";
import { IllustratedMap } from "./IllustratedMap";

export function LocationSection({ heading: H = "h2" }: { heading?: "h1" | "h2" }) {
  return (
    <section className="location wrap" id="visit">
      <div className="location-copy">
        <H>Follow the<br /><em>flavour.</em></H>
        <h3>{restaurant.name}</h3>
        <address>{fullAddress}</address>
        <p><a href={`tel:${restaurant.phone}`}>{restaurant.phoneDisplay}</a></p>
        <dl className="hours">
          {restaurant.hours.map((h) => <div key={h.label}><dt>{h.label}</dt><dd>{h.display}</dd></div>)}
        </dl>
        <p className="muted">Open all seven days. Dine in, pickup and delivery.</p>
        <div className="actions">
          <a className="btn" href={restaurant.directionsUrl} target="_blank" rel="noopener noreferrer"><MapPin size={18} aria-hidden /> Get directions</a>
          <a className="btn ghost" href={`tel:${restaurant.phone}`}><Phone size={18} aria-hidden /> Call</a>
          {whatsappNumber && <a className="text-link" href={whatsappUrl(whatsappNumber)} target="_blank" rel="noopener noreferrer">WhatsApp</a>}
        </div>
      </div>
      <IllustratedMap />
    </section>
  );
}
