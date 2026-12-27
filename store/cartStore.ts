"use client";

import { useMemo } from "react";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { menu } from "@/data/menu";
import { cartLines, entryKey, MAX_QTY, type CartEntry } from "@/lib/cart";

type CartState = {
  entries: CartEntry[];
  note: string; // order-wide cooking instructions
  drawerOpen: boolean;
  hydrated: boolean;
  change: (entry: Omit<CartEntry, "qty">, delta: number) => void;
  remove: (key: string) => void;
  setLineNote: (key: string, note: string) => void;
  setNote: (note: string) => void;
  clear: () => void;
  setDrawer: (open: boolean) => void;
};

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      entries: [],
      note: "",
      drawerOpen: false,
      hydrated: false,
      change: (entry, delta) =>
        set((s) => {
          const key = entryKey(entry);
          const found = s.entries.find((e) => entryKey(e) === key);
          const qty = Math.min(MAX_QTY, (found?.qty ?? 0) + delta);
          if (qty <= 0) return { entries: s.entries.filter((e) => entryKey(e) !== key) };
          return { entries: found ? s.entries.map((e) => (e === found ? { ...e, qty } : e)) : [...s.entries, { ...entry, qty }] };
        }),
      remove: (key) => set((s) => ({ entries: s.entries.filter((e) => entryKey(e) !== key) })),
      setLineNote: (key, note) => set((s) => ({ entries: s.entries.map((e) => (entryKey(e) === key ? { ...e, note } : e)) })),
      setNote: (note) => set({ note }),
      clear: () => set({ entries: [], note: "" }),
      setDrawer: (drawerOpen) => set({ drawerOpen }),
    }),
    { name: "ptd-cart-v1", partialize: (s) => ({ entries: s.entries, note: s.note }), skipHydration: true },
  ),
);

export function useCartLines() {
  const entries = useCart((s) => s.entries);
  return useMemo(() => cartLines(entries, menu), [entries]);
}
