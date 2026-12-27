"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * One place for the homepage scroll motion, driven by data attributes.
 * Everything is visible by default; nothing is hidden if this never runs.
 */
export function ScrollEffects() {
  const pathname = usePathname();
  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const all = (selector: string) => gsap.utils.toArray<HTMLElement>(selector);
      const below = (el: Element) => el.getBoundingClientRect().top > window.innerHeight * 0.9;

      // Photographs drift slower than the page.
      all("[data-parallax]").forEach((el) => {
        gsap.fromTo(el, { yPercent: -8 }, { yPercent: 8, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true } });
      });
      // Headings wipe up out of the line.
      all("[data-wipe]").filter(below).forEach((el) => {
        gsap.fromTo(el, { clipPath: "inset(0 0 100% 0)", y: 40 }, { clipPath: "inset(-10% -5% -15% -5%)", y: 0, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%" } });
      });
      // Review slips are dealt onto the table one after another.
      all("[data-deal]").forEach((group) => {
        if (!below(group)) return;
        gsap.from(group.children, { x: 60, rotate: 5, opacity: 0, duration: 0.6, stagger: 0.15, ease: "power2.out", scrollTrigger: { trigger: group, start: "top 82%" } });
      });
      // The hero headline lifts away as you leave it.
      all("[data-lift]").forEach((el) => {
        gsap.to(el, { yPercent: -18, opacity: 0.2, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top top+=68", end: "bottom top", scrub: true } });
      });
    });
    // Sideways drift only where there is room; phones swipe the strip instead.
    mm.add("(prefers-reduced-motion: no-preference) and (min-width: 900px)", () => {
      gsap.utils.toArray<HTMLElement>("[data-drift]").forEach((el) => {
        gsap.fromTo(el, { x: 80 }, { x: -80, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
      });
    });
    return () => mm.revert();
  }, [pathname]);
  return null;
}
