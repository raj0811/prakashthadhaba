"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/** Clip-mask reveal plus gentle internal parallax. Content is fully visible without JS. */
export function ImageReveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const el = ref.current!;
      const inner = el.firstElementChild;
      if (el.getBoundingClientRect().top > window.innerHeight)
        gsap.fromTo(el, { clipPath: "inset(12% 6% 12% 6%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 85%" } });
      gsap.fromTo(inner, { yPercent: -4, scale: 1.1 }, { yPercent: 4, scale: 1.1, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
    });
    return () => mm.revert();
  }, []);
  return <div ref={ref} className={`reveal ${className}`}>{children}</div>;
}
