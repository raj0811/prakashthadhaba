"use client";

import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { itemCount, subtotal } from "@/lib/cart";
import { rupees } from "@/lib/currency";
import { useCart, useCartLines } from "@/store/cartStore";

export function MobileCartBar() {
  const lines = useCartLines();
  const setDrawer = useCart((s) => s.setDrawer);
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const count = itemCount(lines);
  const show = count > 0 && pathname !== "/cart" && pathname !== "/checkout";

  return (
    <AnimatePresence>
      {show && (
        <motion.button
          type="button"
          className="cart-bar"
          onClick={() => setDrawer(true)}
          initial={{ y: reduce ? 0 : 90 }}
          animate={{ y: 0 }}
          exit={{ y: reduce ? 0 : 90 }}
          transition={{ duration: 0.25 }}
        >
          <span>{count} item{count === 1 ? "" : "s"}</span>
          <strong>{rupees(subtotal(lines))}</strong>
          <span>View cart</span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
