import type { Metadata } from "next";
import Image from "next/image";
import { ImageReveal } from "@/components/animations/ImageReveal";
import { InstagramGallery } from "@/components/sections/InstagramGallery";
import { photos } from "@/data/gallery";

export const metadata: Metadata = { title: "Gallery", description: "Food and life at Pratap The Dhaba, Andheri West.", alternates: { canonical: "/gallery" } };

export default function GalleryPage() {
  return (
    <>
      <div className="wrap gallery-head">
        <h1>Life at<br /><em>the Dhaba.</em></h1>
        <p className="lede">The real rooms, plates and faces are on our Instagram, further down. These food photographs show the kind of table we love and were not taken here.</p>
      </div>
      <div className="wrap gallery">
        {photos.map((p) => (
          <figure key={p.file} className={p.shape}>
            <ImageReveal><Image src={`/food/${p.file}.jpg`} alt={p.alt} fill sizes="(max-width: 700px) 50vw, 33vw" /></ImageReveal>
            <figcaption><a href={p.page} target="_blank" rel="noopener noreferrer">Photo: {p.author} / Unsplash</a></figcaption>
          </figure>
        ))}
      </div>
      <InstagramGallery />
    </>
  );
}
