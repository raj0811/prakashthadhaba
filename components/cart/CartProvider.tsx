"use client";

import { useEffect } from "react";
import { useCart } from "@/store/cartStore";

// Server HTML always renders an empty cart; the saved one is read after mount.
export function CartProvider() {
  useEffect(() => {
    void Promise.resolve(useCart.persist.rehydrate()).then(() => useCart.setState({ hydrated: true }));
    const sync = (e: StorageEvent) => e.key === "ptd-cart-v1" && void useCart.persist.rehydrate();
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);
  return null;
}
