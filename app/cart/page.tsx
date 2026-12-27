import type { Metadata } from "next";
import { CartSummary } from "@/components/cart/CartSummary";

export const metadata: Metadata = { title: "Your order", robots: { index: false } };

export default function CartPage() {
  return (
    <div className="page narrow">
      <h1>Your order</h1>
      <CartSummary />
    </div>
  );
}
