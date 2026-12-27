import type { Metadata } from "next";
import { Logo } from "@/components/brand/Logo";
import { MenuBrowser } from "@/components/menu/MenuBrowser";
import { ShareMenu } from "@/components/menu/ShareMenu";
import { categories } from "@/data/categories";
import { menu } from "@/data/menu";
import { priceNote, siteUrl } from "@/data/restaurant";

export const metadata: Metadata = {
  title: "Menu with prices",
  description: "Pratap The Dhaba menu: tandoori starters, dal makhani, butter chicken, biryani, naans, lassi and jalebi, with prices. Order on WhatsApp.",
  alternates: { canonical: "/menu" },
  openGraph: { title: "Pratap The Dhaba menu", url: "/menu", images: [{ url: "/food/hero-feast.jpg" }] },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Menu",
  name: "Pratap The Dhaba menu",
  url: `${siteUrl}/menu`,
  hasMenuSection: categories.map((c) => ({
    "@type": "MenuSection",
    name: c.name,
    hasMenuItem: menu.filter((m) => m.category === c.id).map((m) => ({
      "@type": "MenuItem",
      name: m.name,
      offers: { "@type": "Offer", price: m.price, priceCurrency: "INR" },
      ...(m.veg && { suitableForDiet: "https://schema.org/VegetarianDiet" }),
    })),
  })),
};

export default function MenuPage() {
  return (
    <div className="menu-page wrap">
      <header className="menu-header">
        <Logo size={64} />
        <h1>Pratap The Dhaba</h1>
        <p className="scrawl">Simply Punjabi</p>
        <ShareMenu />
      </header>
      <MenuBrowser />
      <p className="fine">{priceNote} Dish photos are illustrative.</p>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </div>
  );
}
