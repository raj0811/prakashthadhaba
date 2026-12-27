"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, ShoppingBag } from "lucide-react";
import { itemCount } from "@/lib/cart";
import { useCart, useCartLines } from "@/store/cartStore";
import { Logo } from "../brand/Logo";
import { MobileMenu } from "./MobileMenu";

export const links = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/#our-dhaba", label: "Our Dhaba" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Visit Us" },
];

export function Navbar() {
  const pathname = usePathname();
  const count = itemCount(useCartLines());
  const setDrawer = useCart((s) => s.setDrawer);
  return (
    <header className="nav">
      <div className="nav-inner">
        <Link href="/" className="nav-logo" aria-label="Pratap The Dhaba home"><Logo size={52} /></Link>
        <nav aria-label="Main" className="nav-links">
          {links.map((l) => (
            <Link key={l.href} href={l.href} aria-current={pathname === l.href ? "page" : undefined}>{l.label}</Link>
          ))}
        </nav>
        <div className="nav-actions">
          <button type="button" className="icon bag" onClick={() => setDrawer(true)} aria-label={`Open cart, ${count} items`}>
            <ShoppingBag aria-hidden />
            {count > 0 && <span key={count} className="badge bump">{count}</span>}
          </button>
          <Link href={count ? "/checkout" : "/menu"} className="btn small order">
            Order on WhatsApp <ArrowUpRight size={16} aria-hidden />
          </Link>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
