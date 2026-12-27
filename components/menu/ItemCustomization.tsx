"use client";

import { rupees } from "@/lib/currency";
import type { MenuItem } from "@/data/menu";

type Props = { item: MenuItem; variantId?: string; addOnIds: string[]; onVariant: (id: string) => void; onAddOns: (ids: string[]) => void };

/** Renders only for dishes that have confirmed portions or add-ons in data/menu.ts. */
export function ItemCustomization({ item, variantId, addOnIds, onVariant, onAddOns }: Props) {
  if (!item.variants?.length && !item.addOns?.length) return null;
  return (
    <div className="custom">
      {item.variants?.map((v) => (
        <label key={v.id}>
          <input type="radio" name={`portion-${item.id}`} checked={variantId === v.id} onChange={() => onVariant(v.id)} />
          {v.name} {rupees(v.price)}
        </label>
      ))}
      {item.addOns?.map((a) => (
        <label key={a.id}>
          <input
            type="checkbox"
            checked={addOnIds.includes(a.id)}
            onChange={(e) => onAddOns(e.target.checked ? [...addOnIds, a.id] : addOnIds.filter((id) => id !== a.id))}
          />
          {a.name} +{rupees(a.price)}
        </label>
      ))}
    </div>
  );
}
