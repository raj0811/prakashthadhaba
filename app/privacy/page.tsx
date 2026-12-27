import type { Metadata } from "next";
import { restaurant, fullAddress } from "@/data/restaurant";

export const metadata: Metadata = { title: "Privacy", alternates: { canonical: "/privacy" } };

export default function PrivacyPage() {
  return (
    <div className="page narrow prose">
      <h1>Privacy</h1>
      <p>You do not need an account to use this site, and we do not take payments on it.</p>
      <h2>Your cart</h2>
      <p>The dishes you pick and any cooking instructions are saved in your own browser so they survive a refresh. “Clear cart” removes them.</p>
      <h2>Your details</h2>
      <p>Your name, mobile number and address are used only to write the WhatsApp message on your device. This site does not store them or send them to a server. They reach the restaurant only when you press Send in WhatsApp, where WhatsApp’s own privacy policy applies.</p>
      <h2>Other services</h2>
      <p>Instagram posts load only when you tap them, and Instagram may then set cookies. Google Maps opens only when you follow a map link. The site’s host may keep ordinary server logs.</p>
      <h2>Questions</h2>
      <p>Call {restaurant.phoneDisplay} or visit us at {fullAddress}.</p>
    </div>
  );
}
