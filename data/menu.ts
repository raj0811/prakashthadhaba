import type { CategoryId } from "./categories.ts";

export type Variant = { id: string; name: string; price: number };
export type AddOn = { id: string; name: string; price: number };

export type MenuItem = {
  id: string;
  name: string;
  category: CategoryId;
  description: string;
  price: number; // ₹
  image?: string; // illustrative photo, see data/gallery.ts for credits
  veg: boolean;
  recommended: boolean;
  variants?: Variant[]; // e.g. half / full, only once the restaurant confirms them
  addOns?: AddOn[];
  available: boolean; // set false to show "Sold out"
  source: "swiggy";
  status: "listed-on-swiggy" | "confirmed-by-restaurant";
};

type Row = [CategoryId, "v" | "n", string, number, string, string, boolean];

const rows: Row[] = [
  ["chaat", "v", "Dahi Bhalla", 261, "Soft lentil dumplings in chilled yogurt with tangy chutneys", "dahi-bhalla", false],
  ["chaat", "v", "Bhalla Papdi Chaat", 261, "", "", false],
  ["chaat", "v", "Pani Puri", 234, "8 pieces", "", false],
  ["veg-starters", "v", "Paneer Achari Tikka", 684, "Paneer in dhaba masalas and hung curd, grilled, with chutney and salad", "", true],
  ["veg-starters", "v", "Paneer Pudina Wala", 684, "Mint and hung curd paneer, grilled, with green chutney", "", true],
  ["veg-starters", "v", "Paneer Tikka", 630, "Spiced paneer cubes, smoky from the grill", "paneer-tikka", false],
  ["veg-starters", "v", "Paneer Malai Tikka", 684, "Mild, creamy paneer cubes", "", false],
  ["veg-starters", "v", "Cheese Paneer Tikka", 684, "Cheese-coated paneer tikka", "", false],
  ["veg-starters", "v", "Veg Hara Bhara Kebab", 549, "Spinach, green pea and potato patties with green chutney", "", true],
  ["veg-starters", "v", "Veg Seekh Kebab", 549, "Spiced vegetable skewers", "seekh-kebab", false],
  ["veg-starters", "v", "Makai Seekh Kebab", 549, "Spiced corn kebabs, grilled", "", false],
  ["veg-starters", "v", "Bharwan Aloo Tandoori", 594, "Potatoes stuffed with vegetables and paneer, from the tandoor", "", false],
  ["veg-starters", "v", "Tandoori Chatpata Mushroom", 576, "", "", false],
  ["veg-starters", "v", "Makke De Daane", 450, "", "", false],
  ["veg-starters", "v", "Fried Garlic (20 pieces)", 180, "Pan-fried with spices", "", false],
  ["veg-starters", "v", "Chura Papad", 239, "Crushed papad with chilli and ghee, roasted over coal", "", true],
  ["veg-starters", "v", "Green Chutney (50 ml)", 45, "", "", false],
  ["chicken-starters", "n", "Tandoori Chicken (Half)", 502, "Chilli, curd and spices, cooked in a blazing tandoor", "tandoori-chicken", true],
  ["chicken-starters", "n", "Haryali Chicken (Half)", 502, "", "", false],
  ["chicken-starters", "n", "Chicken Tikka", 684, "Marinated, grilled and finished with tikka masala", "chicken-tikka", true],
  ["chicken-starters", "n", "Chicken Malai Tikka", 684, "Cream and spice marinade, from the tandoor", "", true],
  ["chicken-starters", "n", "Chicken Haryali Tikka", 684, "Yogurt and green spice marinade, grilled", "", true],
  ["chicken-starters", "n", "Chicken Achari Tikka", 684, "", "", false],
  ["chicken-starters", "n", "Chicken Reshmi Kebab", 693, "Mild, tender and smooth", "", true],
  ["chicken-starters", "n", "Chicken Kalmi Kebab", 693, "", "", false],
  ["chicken-starters", "n", "Chicken Tangdi Kebab", 693, "Chicken legs in yogurt and chilli masala, grilled", "", true],
  ["chicken-starters", "n", "Chicken Seekh Kebab", 684, "Juicy minced chicken skewers", "", true],
  ["seafood-starters", "n", "Amritsari Fried Prawns", 782, "", "", false],
  ["seafood-starters", "n", "Macchi Amritsari Fry", 675, "Fish, pan-fried with spices", "", false],
  ["seafood-starters", "n", "Dhaba Special Macchi Dry", 693, "", "", false],
  ["seafood-starters", "n", "Tandoori Macchi", 1107, "", "", false],
  ["mutton-egg-starters", "n", "Mutton Seekh Kebab", 792, "Seasoned mutton on skewers, cooked in the tandoor", "", true],
  ["mutton-egg-starters", "n", "Egg Bhurji", 495, "Spiced scrambled eggs with onion and tomato", "", true],
  ["paneer", "v", "Paneer Butter Masala", 684, "Onion, tomato and cashew gravy with cream and butter", "paneer-butter-masala", true],
  ["paneer", "v", "Kadai Paneer", 684, "Capsicum, onion, chilli, ginger and whole-spice masala", "", true],
  ["paneer", "v", "Paneer Tikka Masala", 684, "Paneer in a yogurt-red gravy", "", false],
  ["paneer", "v", "Paneer Makhani", 686, "Creamy onion-tomato gravy with butter", "", false],
  ["paneer", "v", "Paneer Dhaniya Adraki", 727, "Thick, rich coriander and ginger gravy", "", false],
  ["veg-main", "v", "Sarson Da Saag", 675, "Mustard greens with dollops of butter. Best with makke di roti", "", true],
  ["veg-main", "v", "Kadhi Pakora", 540, "Gram flour curry with pakoras and a tempering", "", true],
  ["veg-main", "v", "Punjabi Dum Aloo", 586, "Serves 1", "", true],
  ["veg-main", "v", "Dum Aloo Amritsari", 587, "Baby potatoes in a creamy tomato gravy", "", false],
  ["veg-main", "v", "Malai Kofta", 594, "Soft dumplings in a mildly spiced gravy", "", false],
  ["veg-main", "v", "Kofta Dhaba's Special", 594, "", "", false],
  ["veg-main", "v", "Methi Mutter Malai", 686, "", "", false],
  ["veg-main", "v", "Methi Makai Malai", 686, "", "", false],
  ["veg-main", "v", "Mixed Veg", 540, "Carrot, capsicum, beans, potato, cauliflower, paneer and mushroom", "", false],
  ["veg-main", "v", "Baingan Da Bharta", 540, "Roasted brinjal mashed with onion, tomato, ginger and garlic", "", false],
  ["veg-main", "v", "Rajma", 540, "Amritsari-style rajma. Good with rice", "", false],
  ["veg-main", "v", "Aloo Gobi", 549, "Potato and cauliflower with turmeric", "", false],
  ["dal", "v", "Dhaba's Special Dal Makhani", 630, "Whole black urad, cooked over a low flame", "dal-makhani", false],
  ["dal", "v", "Yellow Dal Tadka", 499, "Whole red chillies and cumin tempering", "dal-tadka", false],
  ["dal", "n", "Egg Tadka With Dal", 568, "Egg and lentils with spices", "", false],
  ["chicken", "n", "Chicken Makhani", 727, "Butter chicken: onion-tomato gravy with cashew and cream", "butter-chicken", false],
  ["chicken", "n", "Chicken Dhaniya Adraki", 799, "Thick, rich coriander and ginger gravy", "chicken-curry", false],
  ["chicken", "n", "Chicken Tikka Masala", 713, "Grilled tikka in a spicy red gravy", "", false],
  ["chicken", "n", "Chicken Kadai", 713, "Capsicum, onion, chilli and ginger", "", false],
  ["chicken", "n", "Chicken Bawarchi Di Pasand", 739, "Desi-style, raw spices, thick brown gravy", "", false],
  ["chicken", "n", "Murgh Sarson Saag", 693, "", "", false],
  ["chicken", "n", "Chicken Curry Keema Tari", 727, "", "", false],
  ["chicken", "n", "Macchi Da Tikka Masala", 727, "", "", false],
  ["chicken", "n", "Special Chicken Chawla's Curry (Half)", 727, "", "", false],
  ["mutton", "n", "Mutton Rogan Josh", 799, "Mutton braised with fennel, clove and whole spices", "", false],
  ["mutton", "n", "Rara Mutton", 809, "A richly spiced mutton curry", "", false],
  ["seafood", "n", "Prawns Masala", 799, "Prawns in a bold spiced masala", "", false],
  ["egg", "n", "Egg Curry", 495, "Boiled eggs in a smooth gravy", "", false],
  ["egg", "n", "Anda Dal Black", 594, "Egg with black lentils", "", false],
  ["biryani", "n", "Chicken Biryani", 522, "Rice layered with marinated chicken", "chicken-biryani", false],
  ["biryani", "n", "Mutton Biryani", 667, "Dum rice layered with mutton and whole spices", "", false],
  ["biryani", "n", "Prawns Biryani", 667, "Spiced rice with seasoned prawns", "", false],
  ["biryani", "v", "Veg Biryani", 450, "Vegetables and aromatic rice", "", false],
  ["rice", "v", "Jeera Wale Chawal", 299, "Basmati tossed in ghee with cumin", "", true],
  ["rice", "v", "Sada Chawal", 279, "Plain steamed rice", "", false],
  ["rice", "v", "Dal Khichadi", 450, "Rice and dal with a tempering", "", true],
  ["rice", "v", "Palak Khichadi", 468, "Rice, lentils and spinach", "", false],
  ["breads", "v", "Tandoor Di Roti", 99, "Whole wheat, from the tandoor", "", false],
  ["breads", "v", "Butter Roti", 108, "", "", false],
  ["breads", "v", "Namak Ajwain Di Roti", 126, "", "", false],
  ["breads", "v", "Missi Roti", 180, "Gram flour and wheat, spiced", "", false],
  ["breads", "v", "Sada Naan", 144, "", "", false],
  ["breads", "v", "Butter Naan", 162, "From the tandoor, lots of butter", "naan", false],
  ["breads", "v", "Garlic Naan", 180, "", "", false],
  ["breads", "v", "Butter Garlic Naan", 198, "", "", false],
  ["breads", "v", "Cheese Naan", 306, "Stuffed with melted cheese", "", false],
  ["breads", "v", "Cheese Garlic Naan", 306, "", "", false],
  ["breads", "v", "Makke Di Roti", 180, "", "", false],
  ["breads", "v", "Makke Di Roti Butter", 198, "Corn roti off the tawa with butter", "", false],
  ["breads", "v", "Laccha Paratha", 198, "Many flaky layers", "", false],
  ["breads", "v", "Pudina Paratha", 198, "Dried mint and mild spices", "", false],
  ["breads", "v", "Stuffed Paratha", 252, "", "", false],
  ["breads", "v", "Paneer Paratha", 306, "", "", false],
  ["breads", "n", "Mutton Keema Paratha", 324, "", "", false],
  ["raita", "v", "Boondi Raita", 216, "", "", false],
  ["raita", "v", "Aloo Raita", 216, "", "", false],
  ["raita", "v", "Mixed Raita", 216, "", "", false],
  ["raita", "v", "Pineapple Raita", 299, "", "", false],
  ["desserts", "v", "Jalebi & Rabri", 429, "Hot jalebis in syrup, topped with desi rabri", "jalebi", false],
  ["desserts", "v", "Jalebi", 339, "Saffron, syrup, crisp", "", false],
  ["desserts", "v", "Rabri", 299, "Condensed milk, jaggery and nuts", "", false],
  ["desserts", "v", "Gulab Jamun (2 pieces)", 216, "Rose water and cardamom syrup", "", false],
  ["desserts", "v", "Kheer (Punjabiyan Di Pasand)", 265, "", "", false],
  ["desserts", "v", "Gajar Ka Halwa (200 ml)", 391, "Seasonal", "", false],
  ["desserts", "v", "Paan Shot", 118, "", "", false],
  ["drinks", "v", "Sweet Lassi (270 ml)", 249, "Chilled and creamy", "", false],
  ["drinks", "v", "Butter Milk Chaas (270 ml)", 225, "Cool spiced buttermilk", "", false],
  ["drinks", "v", "Mango Aam Panna (270 ml)", 216, "Raw mango cooler", "", false],
  ["drinks", "v", "Shikanji (270 ml)", 216, "Spiced lemonade with black salt and cumin", "", false],
  ["drinks", "v", "Mineral Water (1 l)", 65, "", "", false],
  ["drinks", "v", "Soda (750 ml)", 90, "", "", false],
  ["drinks", "v", "Coke (300 ml)", 75, "", "", false],
  ["drinks", "v", "Sprite (300 ml)", 75, "", "", false],
  ["drinks", "v", "Thums Up (300 ml)", 75, "", "", false],
  ["drinks", "v", "Red Bull (250 ml)", 225, "", "", false],
];

export const slug = (s: string) => s.toLowerCase().replace(/'/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export const menu: MenuItem[] = rows.map(([category, type, name, price, description, image, recommended]) => ({
  id: slug(name),
  name,
  category,
  description,
  price,
  image: image ? `/food/${image}.jpg` : undefined,
  veg: type === "v",
  recommended,
  available: true,
  source: "swiggy",
  status: "listed-on-swiggy",
}));
