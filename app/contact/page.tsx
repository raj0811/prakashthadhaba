import type { Metadata } from "next";
import { LocationSection } from "@/components/sections/LocationSection";
import { restaurant, fullAddress } from "@/data/restaurant";

export const metadata: Metadata = {
  title: "Contact and directions",
  description: `Pratap The Dhaba contact number ${restaurant.phoneDisplay}. ${fullAddress}. Open daily for lunch and dinner.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return <LocationSection heading="h1" />;
}
