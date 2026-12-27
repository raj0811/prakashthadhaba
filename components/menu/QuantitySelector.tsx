"use client";

import { Minus, Plus } from "lucide-react";

type Props = { qty: number; name: string; onChange: (delta: number) => void };

export function QuantitySelector({ qty, name, onChange }: Props) {
  if (!qty)
    return (
      <button type="button" className="add" onClick={() => onChange(1)} aria-label={`Add ${name}`}>
        ADD <Plus size={14} aria-hidden />
      </button>
    );
  return (
    <div className="stepper" role="group" aria-label={`${name} quantity`}>
      <button type="button" onClick={() => onChange(-1)} aria-label={`Remove one ${name}`}>
        <Minus size={16} aria-hidden />
      </button>
      <span key={qty} className="bump" aria-live="polite">{qty}</span>
      <button type="button" onClick={() => onChange(1)} aria-label={`Add one ${name}`}>
        <Plus size={16} aria-hidden />
      </button>
    </div>
  );
}
