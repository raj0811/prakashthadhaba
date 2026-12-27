import type { MenuItem } from "../data/menu.ts";

/** Only ids and quantities are persisted; names and prices always come from the current menu. */
export type CartEntry = { itemId: string; variantId?: string; addOnIds?: string[]; qty: number; note?: string };
export type CartLine = CartEntry & { key: string; name: string; portion?: string; extras: string[]; veg: boolean; unit: number; total: number };

export const MAX_QTY = 50;
export const entryKey = (e: Pick<CartEntry, "itemId" | "variantId" | "addOnIds">) =>
  [e.itemId, e.variantId ?? "", [...(e.addOnIds ?? [])].sort().join("+")].join("|");

export function cartLines(entries: CartEntry[], menu: MenuItem[]): CartLine[] {
  return entries.flatMap((e) => {
    const item = menu.find((m) => m.id === e.itemId);
    if (!item || !item.available || !(e.qty > 0)) return [];
    const variant = item.variants?.find((v) => v.id === e.variantId);
    if (e.variantId && !variant) return [];
    const addOns = item.addOns?.filter((a) => e.addOnIds?.includes(a.id)) ?? [];
    const unit = (variant?.price ?? item.price) + addOns.reduce((s, a) => s + a.price, 0);
    return [{ ...e, key: entryKey(e), name: item.name, portion: variant?.name, extras: addOns.map((a) => a.name), veg: item.veg, unit, total: unit * e.qty }];
  });
}

export const subtotal = (lines: CartLine[]) => lines.reduce((s, l) => s + l.total, 0);
export const itemCount = (lines: CartLine[]) => lines.reduce((s, l) => s + l.qty, 0);
