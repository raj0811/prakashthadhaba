import { Search, X } from "lucide-react";

export function MenuSearch({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div className="search">
      <Search size={18} aria-hidden />
      <input type="search" value={value} onChange={(e) => onChange(e.target.value)} placeholder="Search for your favourite dish…" aria-label="Search the menu" enterKeyHint="search" />
      {value && <button type="button" className="icon" onClick={() => onChange("")} aria-label="Clear search"><X size={18} aria-hidden /></button>}
    </div>
  );
}
