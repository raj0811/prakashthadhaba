"use client";

import { useState } from "react";
import { Play } from "lucide-react";
import { posts } from "@/data/gallery";
import { restaurant } from "@/data/restaurant";

/** Nothing loads from Instagram until the visitor asks, and the link works if the embed can't. */
export function InstagramPost({ path, label }: { path: string; label: string }) {
  const [load, setLoad] = useState(false);
  const url = `https://www.instagram.com/${path}/`;
  return (
    <figure className="post">
      {load ? (
        <iframe src={`${url}embed`} title={label} loading="lazy" allowFullScreen />
      ) : (
        <button type="button" onClick={() => setLoad(true)}>
          <Play aria-hidden />
          <span>{label}</span>
          <small>Loads from Instagram</small>
        </button>
      )}
      <figcaption><a href={url} target="_blank" rel="noopener noreferrer">Open on Instagram</a></figcaption>
    </figure>
  );
}

export function InstagramGallery() {
  return (
    <section className="insta wrap" aria-labelledby="insta-title">
      <div className="section-head">
        <h2 id="insta-title" data-wipe>From our<br /><em>Instagram.</em></h2>
        <a className="btn" href={restaurant.instagram} target="_blank" rel="noopener noreferrer">Follow {restaurant.instagramHandle}</a>
      </div>
      <div className="posts">{posts.map((p) => <InstagramPost key={p.path} {...p} />)}</div>
    </section>
  );
}
