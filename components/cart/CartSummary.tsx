"use client";

import Link from "next/link";
import { priceNote } from "@/data/restaurant";
import { subtotal } from "@/lib/cart";
import { rupees } from "@/lib/currency";
import { useCart, useCartLines } from "@/store/cartStore";
import { CartItem } from "./CartItem";

export function CartSummary({ onNavigate }: { onNavigate?: () => void }) {
  const lines = useCartLines();
  const { note, hydrated, setNote, clear } = useCart();

  if (!hydrated) return <p className="muted pad">Fetching your order…</p>;
  if (!lines.length)
    return (
      <div className="empty">
        <p>Your plate is empty.</p>
        <Link href="/menu" className="btn" onClick={onNavigate}>Open the menu</Link>
      </div>
    );

  return (
    <>
      <ul className="cart-list">{lines.map((l) => <CartItem key={l.key} line={l} />)}</ul>
      <dl className="bill">
        <div className="grand"><dt>Subtotal</dt><dd>{rupees(subtotal(lines))}</dd></div>
        <div><dt>Delivery charges</dt><dd>To be confirmed by restaurant</dd></div>
      </dl>
      <label className="field">
        <span>Special instructions</span>
        <textarea rows={2} maxLength={300} value={note} onChange={(e) => setNote(e.target.value)} placeholder="Less spicy, extra onions, no coriander…" />
      </label>
      <Link href="/checkout" className="btn wide" onClick={onNavigate}>Continue to WhatsApp</Link>
      <div className="cart-foot">
        <Link href="/menu" onClick={onNavigate}>Keep browsing</Link>
        <button type="button" onClick={() => window.confirm("Remove every dish from your order?") && clear()}>Clear cart</button>
      </div>
      <p className="fine">{priceNote}</p>
    </>
  );
}
