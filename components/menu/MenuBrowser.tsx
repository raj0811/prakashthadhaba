"use client";

import { useDeferredValue, useState } from "react";
import { categories } from "@/data/categories";
import { menu, type MenuItem } from "@/data/menu";
import { MenuCategories } from "./MenuCategories";
import { MenuFilters, type Filters } from "./MenuFilters";
import { MenuItemRow } from "./MenuItem";
import { MenuSearch } from "./MenuSearch";

const nameOf = Object.fromEntries(categories.map((c) => [c.id, c.name]));

export function MenuBrowser() {
  const [query, setQuery] = useState("");
  const [filters, setFilters] = useState<Filters>({ diet: "all", available: false });
  const words = useDeferredValue(query).toLowerCase().split(/\s+/).filter(Boolean);

  const match = (m: MenuItem) =>
    (filters.diet === "all" || m.veg === (filters.diet === "veg")) &&
    (!filters.available || m.available) &&
    words.every((w) => `${m.name} ${m.description} ${nameOf[m.category]}`.toLowerCase().includes(w));

  const found = menu.filter(match);
  const filtering = words.length > 0 || filters.diet !== "all" || filters.available;
  const sections = [
    // Recommended repeats dishes, so it is hidden while searching.
    { id: "recommended", name: "Recommended", items: words.length ? [] : found.filter((m) => m.recommended) },
    ...categories.map((c) => ({ id: c.id as string, name: c.name as string, items: found.filter((m) => m.category === c.id) })),
  ].filter((s) => s.items.length);
  const clear = () => {
    setQuery("");
    setFilters({ diet: "all", available: false });
  };

  return (
    <div className="menu-layout">
      <div className="menu-tools">
        <MenuSearch value={query} onChange={setQuery} />
        <MenuFilters value={filters} onChange={setFilters} />
        {filtering && (
          <p className="count" role="status">
            {found.length} dish{found.length === 1 ? "" : "es"} <button type="button" onClick={clear}>Clear filters</button>
          </p>
        )}
      </div>
      <MenuCategories items={sections.map((s) => ({ id: s.id, name: s.name, count: s.items.length }))} />
      <div className="menu-sections">
        {!sections.length && (
          <div className="empty">
            <p>No dish matches that. Try “dal”, “tikka” or “naan”.</p>
            <button type="button" className="btn" onClick={clear}>Clear filters</button>
          </div>
        )}
        {sections.map((s) => (
          <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`}>
            <h2 id={`${s.id}-h`}>{s.name}</h2>
            <ul>{s.items.map((m) => <MenuItemRow key={m.id} item={m} />)}</ul>
          </section>
        ))}
      </div>
    </div>
  );
}
