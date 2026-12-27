import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ImageReveal } from "../animations/ImageReveal";
import { Storefront } from "../brand/Art";

export function DhabaStory() {
  return (
    <section id="our-dhaba" className="story">
      <div className="wrap story-grid">
        <div className="story-art">
          <ImageReveal className="story-wide"><Storefront /></ImageReveal>
          <div className="story-tall">
            <Image src="/food/naan.jpg" alt="A stack of charred naan (illustrative photo)" fill sizes="(max-width: 900px) 40vw, 18vw" />
          </div>
        </div>
        <div className="story-copy">
          <h2 data-wipe>A little Punjab<br /><em>in the heart of Mumbai.</em></h2>
          <p>Authentic North Indian food for 23 years. Lanterns overhead, cane to sit on, and a table that keeps filling up.</p>
          <p>Since October 2026 we have been serving from our new home on Veera Desai Road, Andheri West.</p>
          <p className="scrawl">Thoda aur?</p>
          <Link href="/gallery" className="text-link">Discover our dhaba <ArrowUpRight size={18} aria-hidden /></Link>
        </div>
      </div>
    </section>
  );
}
