"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { restaurant } from "@/data/restaurant";

gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);

const ROUTE = "M142 234 C150 236 150 250 150 272 L146 342 C146 358 160 358 184 356 L214 353 C226 352 228 346 228 334 L229 286 C230 268 240 264 256 263";

/**
 * A decorative sketch of the neighbourhood, deliberately not to scale. Road names and
 * their relative positions follow Google Maps; the truck's path is not turn-by-turn.
 */
export function IllustratedMap() {
  const ref = useRef<HTMLAnchorElement>(null);
  useEffect(() => {
    const mm = gsap.matchMedia(ref);
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: ref.current, start: "top 70%", once: true } });
      tl.fromTo(".route-mask", { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 2, ease: "power1.inOut" })
        .fromTo(".map-truck", { motionPath: { path: ".route-mask", align: ".route-mask", alignOrigin: [0.5, 0.8], end: 0 } }, { motionPath: { path: ".route-mask", align: ".route-mask", alignOrigin: [0.5, 0.8] }, duration: 2.4, ease: "power1.inOut" }, 0.2)
        .fromTo(".sign-glow", { opacity: 0 }, { opacity: 1, duration: 0.6 })
        .fromTo(".map-steam path", { opacity: 0, y: 6 }, { opacity: 1, y: -4, stagger: 0.2, duration: 1, repeat: -1, yoyo: true }, "<")
        .fromTo(".pulse", { scale: 0.6, opacity: 0.9, transformOrigin: "50% 50%" }, { scale: 2.2, opacity: 0, duration: 1.6, repeat: -1 }, "<");
    });
    return () => mm.revert();
  }, []);

  return (
    <a ref={ref} className="thali" href={restaurant.mapsUrl} target="_blank" rel="noopener noreferrer" aria-label="Open Pratap The Dhaba in Google Maps">
      <svg viewBox="0 0 480 480" aria-hidden="true">
        <circle cx="240" cy="240" r="238" fill="#B9B4AA" />
        <circle cx="240" cy="240" r="228" fill="#DCD8CF" />
        <circle cx="240" cy="240" r="212" fill="#FAF4E6" stroke="#8F8A80" strokeWidth="3" />
        <clipPath id="plate"><circle cx="240" cy="240" r="210" /></clipPath>
        <g clipPath="url(#plate)">
          <g stroke="#681D19" strokeWidth="18" fill="none" strokeLinecap="round">
            <path d="M150 0C140 140 160 300 128 480" />
            <path d="M330 0C335 140 372 300 356 480" />
            <path d="M0 148C150 138 320 150 480 122" />
            <path d="M0 372C90 360 200 344 356 352" />
            <path d="M232 140L226 352" strokeWidth="9" />
          </g>
          <g stroke="#E9AA27" strokeWidth="1.5" fill="none" strokeDasharray="7 7">
            <path d="M150 0C140 140 160 300 128 480M330 0C335 140 372 300 356 480M0 148C150 138 320 150 480 122" />
          </g>
          <g className="map-labels">
            <text transform="translate(152 128) rotate(-89)">Link Road</text>
            <text transform="translate(347 196) rotate(83)">Veera Desai Road</text>
            <text x="196" y="128">New Shakti Nagar Road</text>
            <text x="170" y="392">Shantivan Road</text>
          </g>
          <path d={ROUTE} fill="none" stroke="#E9AA27" strokeWidth="6" strokeDasharray="2 10" strokeLinecap="round" mask="url(#draw)" />
          <mask id="draw" maskUnits="userSpaceOnUse" x="0" y="0" width="480" height="480">
            <path className="route-mask" d={ROUTE} fill="none" stroke="#fff" strokeWidth="14" pathLength={1} />
          </mask>
          {/* Metro station */}
          <rect x="88" y="218" width="54" height="24" rx="4" fill="#254535" />
          <text x="115" y="234" className="map-chip">METRO</text>
          <text x="66" y="208" className="map-note">Lower Oshiwara</text>
          {/* Trees */}
          {[[80, 300], [98, 318], [412, 190], [398, 304], [300, 400], [190, 90], [418, 330]].map(([x, y]) => (
            <g key={`${x}-${y}`} stroke="#254535" strokeWidth="2.5" fill="#5B7F5E">
              <path d={`M${x} ${y}v14`} fill="none" />
              <circle cx={x} cy={y - 4} r="11" />
            </g>
          ))}
          {/* Restaurant */}
          <circle className="pulse" cx="274" cy="252" r="28" fill="none" stroke="#A52320" strokeWidth="3" />
          <g stroke="#38271F" strokeWidth="2" strokeLinejoin="round">
            <path d="M244 214h72v50h-72z" fill="#A52320" />
            <path d="M238 214l10-18h64l10 18q-7 9-14 0q-7 9-14 0q-7 9-14 0q-7 9-14 0q-7 9-14 0q-7 9-14 0z" fill="#E9AA27" />
            <path d="M270 236h20v28h-20z" fill="#FAF4E6" />
            <rect x="238" y="170" width="84" height="24" rx="3" fill="#24211D" />
          </g>
          <rect className="sign-glow" x="234" y="166" width="92" height="32" rx="6" fill="none" stroke="#F5A623" strokeWidth="4" />
          <text x="280" y="187" className="map-sign">the Dhaba</text>
          {/* Handi */}
          <path d="M306 290c-14 4-14 24 4 26h8c18-2 18-22 4-26z" fill="#B86B3A" stroke="#38271F" strokeWidth="2" />
          <g className="map-steam" stroke="#8F8A80" strokeWidth="2" fill="none" strokeLinecap="round">
            <path d="M310 284q-5-6 0-12" /><path d="M320 282q-5-7 0-14" />
          </g>
          {/* Truck: rests at the door when motion is off */}
          <g className="map-truck">
            <g transform="translate(244 262)">
              <path d="M0 2h24v18H0z" fill="#254535" stroke="#38271F" strokeWidth="1.5" />
              <path d="M24 8h9l6 7v5H24z" fill="#E9AA27" stroke="#38271F" strokeWidth="1.5" />
              <path d="M0 2q4 6 8 0q4 6 8 0q4 6 8 0" fill="#E9AA27" />
              <circle cx="8" cy="21" r="4.5" fill="#24211D" /><circle cx="31" cy="21" r="4.5" fill="#24211D" />
            </g>
          </g>
        </g>
      </svg>
      <span className="thali-note">Sketch map, not to scale. Tap for Google Maps.</span>
    </a>
  );
}
