import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, DM_Serif_Display, Kalam } from "next/font/google";
import { restaurant, fullAddress, siteUrl } from "@/data/restaurant";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CartProvider } from "@/components/cart/CartProvider";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { MobileCartBar } from "@/components/cart/MobileCartBar";
import "./globals.css";

const display = DM_Serif_Display({ weight: "400", style: ["normal", "italic"], subsets: ["latin"], variable: "--font-display" });
const body = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-body" });
const hand = Kalam({ weight: ["400", "700"], subsets: ["latin"], variable: "--font-hand" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Pratap The Dhaba | Punjabi restaurant in Andheri West, Mumbai", template: "%s | Pratap The Dhaba, Mumbai" },
  description: `Punjabi dhaba in Andheri West, near Oshiwara. See the menu, order on WhatsApp or call ${restaurant.phoneDisplay}. ${fullAddress}.`,
  openGraph: { siteName: restaurant.name, locale: "en_IN", type: "website", images: [{ url: "/food/hero-feast.jpg" }] },
};

export const viewport: Viewport = { themeColor: "#681D19" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: restaurant.name,
  alternateName: restaurant.googleName,
  url: siteUrl,
  telephone: restaurant.phone,
  servesCuisine: ["Punjabi", "North Indian"],
  address: {
    "@type": "PostalAddress",
    streetAddress: `${restaurant.address.street}, ${restaurant.address.locality}`,
    addressLocality: restaurant.address.city,
    addressRegion: restaurant.address.region,
    postalCode: restaurant.address.postalCode,
    addressCountry: "IN",
  },
  geo: { "@type": "GeoCoordinates", latitude: restaurant.geo.lat, longitude: restaurant.geo.lng },
  openingHoursSpecification: restaurant.hours.map((h) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    opens: h.opens,
    closes: h.closes,
  })),
  hasMenu: `${siteUrl}/menu`,
  hasMap: restaurant.mapsUrl,
  sameAs: [restaurant.instagram],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" data-scroll-behavior="smooth" className={`${display.variable} ${body.variable} ${hand.variable}`}>
      <body>
        <a href="#main" className="skip">Skip to content</a>
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
        <CartProvider />
        <CartDrawer />
        <MobileCartBar />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
