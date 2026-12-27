import Image from "next/image";
import { restaurant } from "@/data/restaurant";

/**
 * Interim wordmark drawn after the restaurant's black-and-flame signboard.
 * Replace with the owner's original file via restaurant.logoSrc.
 */
export function Logo({ size = 56 }: { size?: number }) {
  if (restaurant.logoSrc) return <Image src={restaurant.logoSrc} alt={restaurant.name} width={size} height={size} />;
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" role="img" aria-label="Pratap The Dhaba, Simply Punjabi">
      <circle cx="50" cy="50" r="49" fill="#24211D" />
      <circle cx="50" cy="50" r="45" fill="none" stroke="#E9AA27" strokeWidth="1.2" strokeDasharray="2 3" />
      <path id="logo-arc" d="M18 46 A34 34 0 0 1 82 46" fill="none" />
      <text fill="#FAF4E6" fontSize="11" letterSpacing="2.5" fontWeight="700" style={{ fontFamily: "var(--font-body)" }}>
        <textPath href="#logo-arc" startOffset="50%" textAnchor="middle">PRATAP</textPath>
      </text>
      <text x="50" y="62" textAnchor="middle" fill="#F5A623" fontSize="27" style={{ fontFamily: "var(--font-hand)" }} fontWeight="700">Dhaba</text>
      <text x="33" y="40" textAnchor="middle" fill="#E4572E" fontSize="11" style={{ fontFamily: "var(--font-hand)" }}>the</text>
      <text x="50" y="77" textAnchor="middle" fill="#FAF4E6" fontSize="7" letterSpacing="1" style={{ fontFamily: "var(--font-body)" }}>SIMPLY PUNJABI</text>
    </svg>
  );
}
