import type { Metadata } from "next";
import { CheckoutForm } from "@/components/cart/CheckoutForm";

export const metadata: Metadata = { title: "WhatsApp checkout", robots: { index: false } };

export default function CheckoutPage() {
  return (
    <div className="page">
      <h1>Send your order</h1>
      <CheckoutForm />
    </div>
  );
}
