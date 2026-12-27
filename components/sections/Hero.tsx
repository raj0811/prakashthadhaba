import { getImageProps } from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { TextReveal } from "../animations/TextReveal";
import { Truck } from "../brand/Art";

export function Hero() {
  // Phones get an upright photograph, wider screens a landscape one; only one is downloaded.
  const shared = { alt: "Bowls of curry shared at a table (illustrative photo)", sizes: "100vw", fill: true, priority: true } as const;
  const { props: wide } = getImageProps({ ...shared, src: "/food/hero-table.jpg" });
  const { props: tall } = getImageProps({ ...shared, src: "/food/hero-feast.jpg" });

  return (
    <section className="hero">
      <div className="hero-bg" data-parallax>
        <picture>
          <source media="(min-width: 700px)" srcSet={wide.srcSet} sizes={wide.sizes} />
          <img {...tall} alt={shared.alt} />
        </picture>
      </div>
      <div className="hero-copy wrap" data-lift>
        <p className="signboard">Pratap The Dhaba, Mumbai</p>
        <h1>
          <TextReveal
            lines={[
              "Punjab,",
              <em key="s">served in</em>,
              <span key="m" className="underlined">
                Mumbai.
                <svg viewBox="0 0 300 24" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M4 17C70 6 190 3 296 11M40 21c70-7 140-8 200-5" />
                </svg>
              </span>,
            ]}
          />
        </h1>
        <p className="lede">Smoky kebabs, slow-cooked curries, buttery naans and the unmistakable warmth of a Punjabi dhaba.</p>
        <div className="actions">
          <Link href="/menu" className="btn">Explore menu <ArrowUpRight size={18} aria-hidden /></Link>
          <Link href="/checkout" className="text-link">Order on WhatsApp</Link>
        </div>
      </div>
      <Truck className="hero-truck" />
    </section>
  );
}
