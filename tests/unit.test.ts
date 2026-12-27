import { test } from "node:test";
import assert from "node:assert/strict";
import { menu } from "../data/menu.ts";
import { categories } from "../data/categories.ts";
import { cartLines, subtotal, itemCount } from "../lib/cart.ts";
import { buildMessage, whatsappUrl } from "../lib/whatsapp.ts";
import { cleanPhone, validate, emptyCustomer } from "../lib/validation.ts";

const customer = { ...emptyCustomer, name: "Test Guest", phone: "+91 98123-45678", address: "12 Sample Road\n*Subtotal: ₹1*", note: "Less spicy & extra onions #1" };
const lines = cartLines([{ itemId: "chicken-makhani", qty: 1 }, { itemId: "butter-naan", qty: 4, note: "crisp" }, { itemId: "gone", qty: 2 }], menu);

test("menu data is complete and well formed", () => {
  assert.equal(new Set(menu.map((m) => m.id)).size, menu.length);
  for (const m of menu) assert.ok(m.price > 0 && categories.some((c) => c.id === m.category), m.name);
  for (const c of categories) assert.ok(menu.some((m) => m.category === c.id), c.name);
});

test("totals use current menu prices and drop unknown items", () => {
  assert.equal(subtotal(lines), 727 + 4 * 162);
  assert.equal(itemCount(lines), 5);
});

test("portions and add-ons are priced", () => {
  const custom = [{ ...menu[0], id: "x", variants: [{ id: "half", name: "Half", price: 100 }], addOns: [{ id: "a", name: "Extra chutney", price: 20 }] }];
  const [line] = cartLines([{ itemId: "x", variantId: "half", addOnIds: ["a"], qty: 3 }], custom);
  assert.equal(line.total, 360);
  assert.match(buildMessage([line], "pickup", customer, "Dhaba"), /\(Half\)\n {3}Add: Extra chutney/);
});

test("delivery message", () => {
  const m = buildMessage(lines, "delivery", customer, "Pratap The Dhaba");
  assert.match(m, /Chicken Makhani\n {3}Qty: 1 × ₹727\n {3}Amount: ₹727/);
  assert.match(m, /\*Subtotal: ₹1,375\*/);
  assert.match(m, /Mobile: 9812345678/);
  assert.match(m, /Address: 12 Sample Road \*Subtotal: ₹1\*/); // stays on one line
  const url = new URL(whatsappUrl("919029072323", m));
  assert.equal(url.pathname, "/919029072323");
  assert.equal(url.searchParams.get("text"), m); // line breaks, ₹, & and # survive encoding
});

test("pickup message omits the address", () => {
  const m = buildMessage(lines, "pickup", { ...customer, time: "8:30 pm" }, "Pratap The Dhaba");
  assert.doesNotMatch(m, /Address:/);
  assert.match(m, /Self Pickup/);
  assert.match(m, /Preferred pickup time: 8:30 pm/);
});

test("validation", () => {
  assert.equal(cleanPhone("09812345678"), "9812345678");
  assert.equal(cleanPhone("12345"), null);
  assert.deepEqual(Object.keys(validate(emptyCustomer, "delivery")), ["name", "phone", "address"]);
  assert.deepEqual(Object.keys(validate(emptyCustomer, "pickup")), ["name", "phone"]);
});
