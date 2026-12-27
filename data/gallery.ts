// Illustrative stock photography under the Unsplash License. None of it was taken at
// Pratap The Dhaba; swap in the restaurant's own photos here and in data/menu.ts.
export type Photo = { file: string; alt: string; author: string; page: string; shape: "tall" | "wide" | "square" };

const u = (slug: string) => `https://unsplash.com/photos/${slug}`;

export const photos: Photo[] = [
  { file: "tandoor", alt: "A baker lifting flatbread from a tandoor", author: "Zoshua Colah", page: u("xMnjuJY4e78"), shape: "wide" },
  { file: "hero-table", alt: "Brass bowls of curry shared at a table", author: "Siyi", page: u("ESP18otLeBE"), shape: "wide" },
  { file: "thali", alt: "A steel thali filled with small dishes", author: "Barun Ghosh", page: u("wClFKcjhNcI"), shape: "square" },
  { file: "hero-feast", alt: "Copper handis of curry, rice and breads shared across a table", author: "Perspective Studio", page: u("DUOpUlw4uLY"), shape: "tall" },
  { file: "tandoori-chicken", alt: "Tandoori chicken with naan and green chutney", author: "Esperanza Doronila", page: u("Xns5s92Ipcc"), shape: "wide" },
  { file: "dal-makhani", alt: "Dal makhani with rice and flatbread", author: "Zoshua Colah", page: u("YNMLJcE9sdk"), shape: "square" },
  { file: "chicken-tikka", alt: "Chicken skewers over glowing charcoal", author: "Hamid Roshaan", page: u("uIiMSu88RZQ"), shape: "wide" },
  { file: "jalebi", alt: "A golden spiral of jalebi", author: "Shoeib Abolhassani", page: u("NsFJOFvAt2I"), shape: "square" },
  { file: "naan", alt: "A stack of charred naan", author: "Sweetyoga Justine", page: u("-C93EET79kU"), shape: "tall" },
  { file: "paneer-tikka", alt: "Paneer tikka on a sizzling iron platter", author: "Viktor Forgacs", page: u("WmKXu-bzygo"), shape: "square" },
  { file: "chicken-biryani", alt: "Chicken biryani with cucumber and mint", author: "Shreyak Singh", page: u("0j4bisyPo3M"), shape: "wide" },
  { file: "butter-chicken", alt: "Butter chicken finished with cream", author: "Raman", page: u("sqcH2q7lkvo"), shape: "square" },
  { file: "paneer-butter-masala", alt: "Paneer butter masala with rice", author: "Kalyani Akella", page: u("vgTntT8PmIM"), shape: "tall" },
  { file: "dal-tadka", alt: "Yellow dal with a whole chilli tempering", author: "Anil Sharma", page: u("O_MFjbig3hA"), shape: "square" },
  { file: "seekh-kebab", alt: "Seekh kebabs with onion rings and lemon", author: "Rimsha Noor", page: u("-b6-5AfZn6M"), shape: "wide" },
  { file: "chicken-curry", alt: "Chicken curry in a copper pan", author: "Perspective Studio", page: u("zRZxs9tDha0"), shape: "square" },
  { file: "dahi-bhalla", alt: "Dahi bhalla dusted with chilli", author: "Sahil Shah", page: u("8ZJ-Ip0KCV8"), shape: "square" },
];

// Official public posts from @pratapsthedhaba, shown through Instagram's own embed.
export const posts = [
  { path: "reel/DhDZLLAo8Lz", label: "Reel from 17 December 2026" },
  { path: "p/DhNo1EZokD5", label: "Post from 21 December 2026" },
  { path: "reel/Dg7ahxGoq__", label: "Reel from 14 December 2026" },
];
