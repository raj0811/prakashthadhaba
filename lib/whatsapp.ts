import { itemCount, subtotal, type CartLine } from "./cart.ts";
import { rupees } from "./currency.ts";
import { cleanPhone, type Customer, type OrderType } from "./validation.ts";

/** Beyond this, some browsers and WhatsApp clients truncate the link. */
export const MAX_URL = 4000;

// Customer text stays on one line so it can't pose as another part of the order.
const one = (s: string | undefined) => (s ?? "").replace(/\s+/g, " ").trim();
const RULE = "----------------------------";

export function buildMessage(lines: CartLine[], type: OrderType, c: Customer, restaurantName: string): string {
  const out = ["Hello " + restaurantName + "!", "", "I would like to place an order.", "", "*MY ORDER*", RULE, ""];
  lines.forEach((l, i) => {
    out.push(`${i + 1}. ${l.name}${l.portion ? ` (${l.portion})` : ""}`);
    if (l.extras.length) out.push(`   Add: ${l.extras.join(", ")}`);
    out.push(`   Qty: ${l.qty} × ${rupees(l.unit)}`, `   Amount: ${rupees(l.total)}`);
    if (one(l.note)) out.push(`   Note: ${one(l.note)}`);
    out.push("");
  });
  out.push(RULE, "", `*Subtotal: ${rupees(subtotal(lines))}* (${itemCount(lines)} items)`, "");
  out.push(`*Order Type:* ${type === "delivery" ? "Home Delivery" : "Self Pickup"}`, "", "*Customer Details*", "");
  out.push(`Name: ${one(c.name)}`, `Mobile: ${cleanPhone(c.phone) ?? one(c.phone)}`);
  if (type === "delivery") {
    out.push(`Address: ${one(c.address)}`);
    if (one(c.landmark)) out.push(`Landmark: ${one(c.landmark)}`);
  } else if (one(c.time)) {
    out.push(`Preferred pickup time: ${one(c.time)}`);
  }
  if (one(c.note)) out.push("", "*Special Instructions*", one(c.note));
  const confirm = type === "delivery" ? "delivery charges and estimated delivery time" : "pickup time";
  out.push("", `Please confirm availability, final bill and ${confirm}.`, "", "Thank you!");
  return out.join("\n");
}

export const whatsappUrl = (number: string, message?: string) =>
  `https://wa.me/${number}${message ? `?text=${encodeURIComponent(message)}` : ""}`;
