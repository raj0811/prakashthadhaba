"use client";

import { useState } from "react";
import { restaurant, whatsappNumber } from "@/data/restaurant";
import { MAX_URL, whatsappUrl } from "@/lib/whatsapp";

export function WhatsAppOrder({ message }: { message: string }) {
  const [status, setStatus] = useState<"" | "opened" | "copied" | "copy-failed">("");
  const full = whatsappUrl(whatsappNumber, message);
  const long = full.length > MAX_URL;

  async function copy() {
    try {
      await navigator.clipboard.writeText(message);
      setStatus("copied");
    } catch {
      setStatus("copy-failed");
    }
  }

  return (
    <div className="send">
      <h2>Your message</h2>
      <pre className="preview-msg" tabIndex={0}>{message}</pre>
      {!whatsappNumber ? (
        <p className="warn">WhatsApp ordering is not switched on yet. Copy your order, or call {restaurant.phoneDisplay}.</p>
      ) : (
        <>
          {long && <p className="warn">This is a long order. Copy it first, then paste it into the WhatsApp chat.</p>}
          <a
            id="send-whatsapp"
            className="btn wide whatsapp"
            href={long ? whatsappUrl(whatsappNumber, "Hello! I am pasting my order below.") : full}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => {
              if (long) void navigator.clipboard?.writeText(message).catch(() => {});
              setStatus("opened");
            }}
          >
            Send order on WhatsApp
          </a>
        </>
      )}
      <button type="button" className="btn ghost wide" onClick={copy}>Copy order</button>
      <div role="status">
        {status === "opened" && <p className="notice">Your order is ready to send. Press Send in WhatsApp, then please wait for confirmation from the restaurant. Your cart is still saved here.</p>}
        {status === "copied" && <p className="notice">Order copied.</p>}
        {status === "copy-failed" && <p className="warn">Copying is blocked in this browser. Press and hold the message above to select it.</p>}
      </div>
    </div>
  );
}
