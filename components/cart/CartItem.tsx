"use client";

import { Trash2 } from "lucide-react";
import type { CartLine } from "@/lib/cart";
import { rupees } from "@/lib/currency";
import { useCart } from "@/store/cartStore";
import { VegMark } from "../menu/AddControl";
import { QuantitySelector } from "../menu/QuantitySelector";

export function CartItem({ line }: { line: CartLine }) {
  const { change, remove, setLineNote } = useCart.getState();
  return (
    <li className="cart-item">
      <div className="cart-item-top">
        <div>
          <p className="dish-name"><VegMark veg={line.veg} />{line.name}</p>
          <p className="muted">
            {line.portion && `${line.portion}, `}
            {line.extras.length > 0 && `${line.extras.join(", ")}, `}
            {rupees(line.unit)} each
          </p>
        </div>
        <strong>{rupees(line.total)}</strong>
      </div>
      <div className="cart-item-actions">
        <QuantitySelector qty={line.qty} name={line.name} onChange={(d) => change(line, d)} />
        <input
          className="line-note"
          aria-label={`Note for ${line.name}`}
          placeholder="Note for this dish"
          maxLength={100}
          value={line.note ?? ""}
          onChange={(e) => setLineNote(line.key, e.target.value)}
        />
        <button type="button" className="icon" onClick={() => remove(line.key)} aria-label={`Remove ${line.name}`}>
          <Trash2 size={18} aria-hidden />
        </button>
      </div>
    </li>
  );
}
