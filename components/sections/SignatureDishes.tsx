"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { menu } from "@/data/menu";
import { rupees } from "@/lib/currency";
import { AddControl, VegMark } from "../menu/AddControl";
import { Lassi, Kadhai } from "../brand/Art";

const ids = [
  "dhabas-special-dal-makhani", "chicken-makhani", "tandoori-chicken-half", "chicken-dhaniya-adraki", "amritsari-fried-prawns",
  "kadhi-pakora", "paneer-tikka", "chicken-biryani", "dahi-bhalla", "jalebi-rabri", "sweet-lassi-270ml",
];
const dishes = ids.flatMap((id) => menu.find((m) => m.id === id) ?? []);

export function SignatureDishes() {
  const rail = useRef<HTMLUListElement>(null);
  const drag = useRef<{ x: number; left: number; moved: boolean } | null>(null);
  const step = (dir: number) => rail.current?.scrollBy({ left: dir * rail.current.clientWidth * 0.8, behavior: "smooth" });

  return (
    <section className="signature" aria-labelledby="good-stuff">
      <div className="wrap section-head">
        <h2 id="good-stuff" data-wipe>The good<br /><em>stuff.</em></h2>
        <div className="arrows">
          <button type="button" onClick={() => step(-1)} aria-label="Previous dishes"><ArrowLeft aria-hidden /></button>
          <button type="button" onClick={() => step(1)} aria-label="Next dishes"><ArrowRight aria-hidden /></button>
        </div>
      </div>
      {/* Touch swipes natively; this adds mouse dragging. */}
      <ul
        ref={rail}
        className="rail"
        tabIndex={0}
        aria-label="Signature dishes"
        onPointerDown={(e) => {
          if (e.pointerType === "mouse" && e.button === 0) drag.current = { x: e.clientX, left: e.currentTarget.scrollLeft, moved: false };
        }}
        onPointerMove={(e) => {
          const d = drag.current;
          if (!d) return;
          if (Math.abs(e.clientX - d.x) > 6) d.moved = true;
          if (d.moved) e.currentTarget.scrollLeft = d.left - (e.clientX - d.x);
        }}
        onPointerUp={() => setTimeout(() => (drag.current = null))}
        onPointerLeave={() => (drag.current = null)}
        onClickCapture={(e) => drag.current?.moved && (e.preventDefault(), e.stopPropagation())}
      >
        {dishes.map((d) => (
          <li key={d.id} className="dish">
            <div className="dish-photo">
              {d.image ? (
                <Image src={d.image} alt={`${d.name} (illustrative photo)`} fill sizes="(max-width: 700px) 75vw, 340px" draggable={false} />
              ) : d.category === "drinks" ? (
                <Lassi className="dish-art" />
              ) : (
                <Kadhai className="dish-art" />
              )}
            </div>
            <h3><VegMark veg={d.veg} />{d.name}</h3>
            <p>{d.description}</p>
            <div className="dish-foot">
              <strong>{rupees(d.price)}</strong>
              <AddControl item={d} />
            </div>
          </li>
        ))}
      </ul>
      <div className="wrap">
        <Link href="/menu" className="text-link">Explore the full menu <ArrowUpRight size={18} aria-hidden /></Link>
        <p className="fine">Photos are illustrative, not taken in our kitchen.</p>
      </div>
    </section>
  );
}
