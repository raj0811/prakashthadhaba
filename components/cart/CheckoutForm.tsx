"use client";

import { useState } from "react";
import Link from "next/link";
import { restaurant, priceNote } from "@/data/restaurant";
import { subtotal } from "@/lib/cart";
import { rupees } from "@/lib/currency";
import { emptyCustomer, validate, type Customer, type OrderType } from "@/lib/validation";
import { buildMessage } from "@/lib/whatsapp";
import { useCart, useCartLines } from "@/store/cartStore";
import { WhatsAppOrder } from "./WhatsAppOrder";

// Customer details live only in this component's memory and are never saved.
export function CheckoutForm() {
  const lines = useCartLines();
  const { hydrated, note, setNote } = useCart();
  const [type, setType] = useState<OrderType>(restaurant.orderTypes.delivery ? "delivery" : "pickup");
  const [customer, setCustomer] = useState<Customer>(emptyCustomer);
  const [errors, setErrors] = useState<ReturnType<typeof validate>>({});
  const [review, setReview] = useState(false);

  if (!hydrated) return <p className="muted pad">Fetching your order…</p>;
  if (!lines.length)
    return (
      <div className="empty">
        <p>Add a dish before checking out.</p>
        <Link href="/menu" className="btn">Open the menu</Link>
      </div>
    );

  const set = (key: keyof Customer) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setCustomer((c) => ({ ...c, [key]: e.target.value }));
  const field = (key: keyof Customer, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <label className="field">
      <span>{label}</span>
      <input name={key} value={customer[key]} onChange={set(key)} aria-invalid={!!errors[key]} aria-describedby={errors[key] ? `${key}-error` : undefined} {...props} />
      {errors[key] && <small id={`${key}-error`}>{errors[key]}</small>}
    </label>
  );

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const found = validate(customer, type);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) return (e.currentTarget.elements.namedItem(first) as HTMLElement).focus();
    setReview(true);
    window.scrollTo(0, 0);
  }

  const summary = (
    <div className="summary">
      <h2>Your order</h2>
      <ul>
        {lines.map((l) => <li key={l.key}><span>{l.qty} × {l.name}{l.portion && ` (${l.portion})`}</span><span>{rupees(l.total)}</span></li>)}
      </ul>
      <p className="grand"><span>Subtotal</span><span>{rupees(subtotal(lines))}</span></p>
      <p className="fine">Delivery charges and final bill are confirmed by the restaurant. {priceNote}</p>
      <Link href="/cart">Edit cart</Link>
    </div>
  );

  if (review)
    return (
      <div className="checkout">
        {summary}
        <div>
          <button type="button" className="text-link" onClick={() => setReview(false)}>Change details</button>
          <WhatsAppOrder message={buildMessage(lines, type, { ...customer, note }, restaurant.name)} />
        </div>
      </div>
    );

  return (
    <div className="checkout">
      {summary}
      <form onSubmit={submit} noValidate>
        <fieldset className="choices">
          <legend>How would you like it?</legend>
          {(["delivery", "pickup"] as const).filter((t) => restaurant.orderTypes[t]).map((t) => (
            <label key={t}>
              <input type="radio" name="type" checked={type === t} onChange={() => { setType(t); setErrors({}); }} />
              {t === "delivery" ? "Home delivery" : "Self pickup"}
            </label>
          ))}
        </fieldset>
        {field("name", "Your name", { autoComplete: "name", maxLength: 60 })}
        {field("phone", "Mobile number", { type: "tel", inputMode: "tel", autoComplete: "tel", maxLength: 16 })}
        {type === "delivery" ? (
          <>
            {field("address", "Delivery address", { autoComplete: "street-address", maxLength: 250 })}
            {field("landmark", "Landmark (optional)", { maxLength: 80 })}
          </>
        ) : (
          field("time", "Preferred pickup time (optional)", { placeholder: "e.g. 8:30 pm", maxLength: 30 })
        )}
        <label className="field">
          <span>Special instructions (optional)</span>
          <textarea rows={2} maxLength={300} value={note} onChange={(e) => setNote(e.target.value)} />
        </label>
        <button type="submit" className="btn wide">Review message</button>
      </form>
    </div>
  );
}
