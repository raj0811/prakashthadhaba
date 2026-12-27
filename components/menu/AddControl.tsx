"use client";

import { useState } from "react";
import type { MenuItem } from "@/data/menu";
import { entryKey } from "@/lib/cart";
import { useCart } from "@/store/cartStore";
import { ItemCustomization } from "./ItemCustomization";
import { QuantitySelector } from "./QuantitySelector";

export function AddControl({ item }: { item: MenuItem }) {
  const [variantId, setVariant] = useState(item.variants?.[0]?.id);
  const [addOnIds, setAddOns] = useState<string[]>([]);
  const entry = { itemId: item.id, variantId, addOnIds };
  const qty = useCart((s) => s.entries.find((e) => entryKey(e) === entryKey(entry))?.qty ?? 0);
  const change = useCart((s) => s.change);

  if (!item.available) return <span className="soldout">Sold out today</span>;
  return (
    <>
      <ItemCustomization item={item} variantId={variantId} addOnIds={addOnIds} onVariant={setVariant} onAddOns={setAddOns} />
      <QuantitySelector qty={qty} name={item.name} onChange={(d) => change(entry, d)} />
    </>
  );
}

export function VegMark({ veg }: { veg: boolean }) {
  return <span className={`mark ${veg ? "veg" : "nonveg"}`} role="img" aria-label={veg ? "Vegetarian" : "Non-vegetarian"} />;
}
