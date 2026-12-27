"use client";

import { useState } from "react";
import { Share2 } from "lucide-react";

export function ShareMenu() {
  const [status, setStatus] = useState("");
  async function share() {
    const url = `${location.origin}/menu`;
    try {
      if (navigator.share) return await navigator.share({ title: "Pratap The Dhaba menu", url });
      await navigator.clipboard.writeText(url);
      setStatus("Menu link copied");
    } catch (e) {
      if ((e as Error).name !== "AbortError") setStatus(`Copy this link: ${url}`);
    }
  }
  return (
    <p className="share">
      <button type="button" className="text-link" onClick={share}><Share2 size={16} aria-hidden /> Share menu</button>
      <span role="status">{status}</span>
    </p>
  );
}
