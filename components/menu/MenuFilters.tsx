export type Filters = { diet: "all" | "veg" | "nonveg"; available: boolean };

const diets = [["all", "All"], ["veg", "Veg"], ["nonveg", "Non-veg"]] as const;

export function MenuFilters({ value, onChange }: { value: Filters; onChange: (f: Filters) => void }) {
  return (
    <div className="filters" role="group" aria-label="Filter the menu">
      {diets.map(([id, label]) => (
        <button key={id} type="button" aria-pressed={value.diet === id} onClick={() => onChange({ ...value, diet: id })}>{label}</button>
      ))}
      <button type="button" aria-pressed={value.available} onClick={() => onChange({ ...value, available: !value.available })}>Available</button>
    </div>
  );
}
