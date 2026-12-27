"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";
import { useCart } from "@/store/cartStore";
import { CartSummary } from "./CartSummary";

export function CartDrawer() {
  const open = useCart((s) => s.drawerOpen);
  const setDrawer = useCart((s) => s.setDrawer);
  const ref = useRef<HTMLDialogElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const d = ref.current;
    if (open && !d?.open) d?.showModal();
    else if (!open && d?.open) d.close();
  }, [open]);
  useEffect(() => setDrawer(false), [pathname, setDrawer]);

  return (
    <dialog ref={ref} className="drawer" aria-labelledby="drawer-title" onClose={() => setDrawer(false)} onClick={(e) => e.target === ref.current && setDrawer(false)}>
      <div className="drawer-inner">
        <header className="drawer-head">
          <h2 id="drawer-title">Your order</h2>
          <button type="button" className="icon" onClick={() => setDrawer(false)} aria-label="Close cart"><X aria-hidden /></button>
        </header>
        {open && <CartSummary onNavigate={() => setDrawer(false)} />}
      </div>
    </dialog>
  );
}
