import Link from "next/link";
import { restaurant, fullAddress, whatsappNumber } from "@/data/restaurant";
import { whatsappUrl } from "@/lib/whatsapp";
import { Logo } from "../brand/Logo";
import { Truck } from "../brand/Art";
import { AnimatedBorder } from "../animations/AnimatedBorder";

export function Footer() {
  return (
    <footer className="footer">
      <AnimatedBorder />
      <div className="wrap">
        <p className="footer-big">Come hungry.<br />Leave happy.</p>
        <Truck className="footer-truck" />
        <div className="footer-cols">
          <div>
            <Logo size={88} />
            <p>{fullAddress}</p>
            {restaurant.hours.map((h) => <p key={h.label}>{h.label}: {h.display}, every day</p>)}
          </div>
          <nav aria-label="Footer">
            <Link href="/menu">Menu</Link>
            <Link href="/#our-dhaba">Our Dhaba</Link>
            <Link href="/gallery">Gallery</Link>
            <Link href="/contact">Contact</Link>
            <Link href="/privacy">Privacy policy</Link>
          </nav>
          <div>
            <a href={`tel:${restaurant.phone}`}>Call {restaurant.phoneDisplay}</a>
            {whatsappNumber && <a href={whatsappUrl(whatsappNumber)} target="_blank" rel="noopener noreferrer">WhatsApp</a>}
            <a href={restaurant.directionsUrl} target="_blank" rel="noopener noreferrer">Get directions</a>
            <a href={restaurant.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
          </div>
        </div>
        <p className="copy">© {new Date().getFullYear()} {restaurant.name}, Mumbai</p>
      </div>
    </footer>
  );
}
