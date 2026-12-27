export const categories = [
  { id: "chaat", name: "Punjabi Chaat" },
  { id: "veg-starters", name: "Veg Starters" },
  { id: "chicken-starters", name: "Chicken from the Tandoor" },
  { id: "seafood-starters", name: "Fish & Prawn Starters" },
  { id: "mutton-egg-starters", name: "Mutton & Egg Starters" },
  { id: "paneer", name: "Paneer" },
  { id: "veg-main", name: "Veg Main Course" },
  { id: "dal", name: "Dal" },
  { id: "chicken", name: "Chicken Curries" },
  { id: "mutton", name: "Mutton" },
  { id: "seafood", name: "Seafood" },
  { id: "egg", name: "Egg" },
  { id: "biryani", name: "Biryani" },
  { id: "rice", name: "Rice & Khichdi" },
  { id: "breads", name: "Rotis, Naans & Parathas" },
  { id: "raita", name: "Raita" },
  { id: "desserts", name: "Meetha" },
  { id: "drinks", name: "Lassi & Drinks" },
] as const;

export type CategoryId = (typeof categories)[number]["id"];
