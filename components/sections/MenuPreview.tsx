"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { categories, type CategoryId } from "@/data/categories";
import { menu } from "@/data/menu";
import { MenuItemRow } from "../menu/MenuItem";

const tabs: CategoryId[] = ["veg-starters", "chicken-starters", "dal", "breads", "desserts"];

export function MenuPreview() {
  const [active, setActive] = useState<CategoryId>(tabs[0]);
  return (
    <section className="preview wrap" aria-labelledby="preview-title">
      <div className="card">
        <h2 id="preview-title">A taste of<br /><em>the menu.</em></h2>
        <div className="tabs" role="group" aria-label="Choose a section of the menu">
          {tabs.map((id) => (
            <button key={id} type="button" aria-pressed={active === id} onClick={() => setActive(id)}>
              {categories.find((c) => c.id === id)!.name}
            </button>
          ))}
        </div>
        <ul>{menu.filter((m) => m.category === active).slice(0, 5).map((m) => <MenuItemRow key={m.id} item={m} />)}</ul>
        <Link href={`/menu#${active}`} className="btn">See the whole menu <ArrowUpRight size={18} aria-hidden /></Link>
      </div>
    </section>
  );
}
