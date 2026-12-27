"use client";

import { useEffect, useState } from "react";

/** Plain anchor links (stable, shareable), with the section on screen highlighted. */
export function MenuCategories({ items }: { items: { id: string; name: string; count: number }[] }) {
  const [active, setActive] = useState(items[0]?.id);
  const key = items.map((i) => i.id).join();

  useEffect(() => {
    const sections = key.split(",").flatMap((id) => document.getElementById(id) ?? []);
    const io = new IntersectionObserver(
      (entries) => {
        const top = entries.filter((e) => e.isIntersecting)[0];
        if (top) setActive(top.target.id);
      },
      { rootMargin: "-25% 0px -65% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [key]);

  useEffect(() => {
    // Keep the highlighted chip in view on the horizontal mobile bar without moving the page.
    const link = document.querySelector<HTMLElement>(`.cats a[href="#${active}"]`);
    const bar = link?.parentElement;
    if (link && bar) bar.scrollTo({ left: link.offsetLeft - bar.clientWidth / 2 + link.clientWidth / 2 });
  }, [active]);

  return (
    <nav className="cats" aria-label="Menu sections">
      {items.map((c) => (
        <a key={c.id} href={`#${c.id}`} aria-current={active === c.id ? "true" : undefined}>
          {c.name} <small>{c.count}</small>
        </a>
      ))}
    </nav>
  );
}
