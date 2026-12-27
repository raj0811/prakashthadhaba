"use client";

import { useRef } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { restaurant } from "@/data/restaurant";
import { links } from "./Navbar";

export function MobileMenu() {
  const ref = useRef<HTMLDialogElement>(null);
  const close = () => ref.current?.close();
  return (
    <>
      <button type="button" className="icon burger" onClick={() => ref.current?.showModal()} aria-label="Open navigation">
        <Menu aria-hidden />
      </button>
      <dialog ref={ref} className="sheet-nav" aria-label="Navigation">
        <button type="button" className="icon" onClick={close} aria-label="Close navigation"><X aria-hidden /></button>
        <nav>
          {links.map((l) => <Link key={l.href} href={l.href} onClick={close}>{l.label}</Link>)}
        </nav>
        <a href={`tel:${restaurant.phone}`}>Call {restaurant.phoneDisplay}</a>
      </dialog>
    </>
  );
}
