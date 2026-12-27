import type { Metadata } from "next";
import { AnimatedBorder } from "@/components/animations/AnimatedBorder";
import { ScrollEffects } from "@/components/animations/ScrollEffects";
import { Hero } from "@/components/sections/Hero";
import { ImageBand } from "@/components/sections/ImageBand";
import { SignatureDishes } from "@/components/sections/SignatureDishes";
import { DhabaStory } from "@/components/sections/DhabaStory";
import { MenuPreview } from "@/components/sections/MenuPreview";
import { Reviews } from "@/components/sections/Reviews";
import { InstagramGallery } from "@/components/sections/InstagramGallery";
import { LocationSection } from "@/components/sections/LocationSection";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <>
      <Hero />
      <AnimatedBorder />
      <SignatureDishes />
      <ImageBand
        src="/food/tandoor.jpg"
        alt="Flatbread being baked in a tandoor (illustrative photo)"
        title="Straight from"
        accent="the tandoor."
        text="Kebabs, tikkas and naans, hot off the coals."
        href="/menu#chicken-starters"
        cta="See the tandoor menu"
      />
      <DhabaStory />
      <MenuPreview />
      <ImageBand
        src="/people/friends-dinner.jpg"
        alt="Friends sharing dinner at a long table (illustrative photo)"
        title="Bring your people."
        accent="Come hungry."
        text="Lunch from noon, dinner till 1 am, every day."
        href="/contact"
        cta="Plan your visit"
        align="right"
      />
      <Reviews />
      <ImageBand
        src="/food/thali.jpg"
        alt="A steel thali filled with dishes (illustrative photo)"
        title="Thoda aur?"
        accent="Ek plate aur!"
        text="Build your order and send it to us on WhatsApp."
        href="/menu"
        cta="Start your order"
      />
      <InstagramGallery />
      <LocationSection />
      <ScrollEffects />
    </>
  );
}
