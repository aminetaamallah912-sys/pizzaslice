export type Pizza = {
  id: string;
  name: string;
  ar: string;
  description: string;
  prices: [number, number, number];
  tag?: string;
  veg?: boolean;
  spicy?: boolean;
};

export const PHONE = "+216 56 640 791";
export const PHONE_RAW = "21656640791";
export const ADDRESS =
  "Rue Beït Al Hekma, Mansoura, Kairouan 3100, Tunisia";
export const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Pizza+Slice+Rue+Be%C3%AFt+Al+Hekma+Kairouan";

export const SIZES = [
  { id: "s", label: "S", cm: 22 },
  { id: "m", label: "M", cm: 30 },
  { id: "l", label: "L", cm: 40 },
] as const;

export type SizeId = (typeof SIZES)[number]["id"];

export const EXTRAS = [
  { id: "mozza", label: "Extra mozzarella", price: 1.5 },
  { id: "merguez", label: "Double merguez", price: 3 },
  { id: "olives", label: "Green olives", price: 1 },
  { id: "harissa", label: "Harissa, hot", price: 0.5 },
  { id: "egg", label: "Egg on top", price: 1 },
  { id: "chevre", label: "Goat cheese", price: 2 },
] as const;

export const PIZZAS: Pizza[] = [
  {
    id: "margherita",
    name: "Margherita",
    ar: "مارغريتا",
    description: "Tomato, mozzarella, fresh basil, olive oil.",
    prices: [6.5, 9.5, 13.5],
    tag: "The standard",
    veg: true,
  },
  {
    id: "reine",
    name: "Reine",
    ar: "الملكة",
    description: "Turkey ham, mushrooms, mozzarella, oregano.",
    prices: [8, 11.5, 15.5],
  },
  {
    id: "quatre",
    name: "Quatre fromages",
    ar: "أربعة أجبان",
    description: "Mozzarella, edam, gorgonzola, parmesan.",
    prices: [9, 13, 17],
    tag: "Rich",
    veg: true,
  },
  {
    id: "thon",
    name: "Thon",
    ar: "تونة",
    description: "Tuna, green olives, capers, red onion, lemon.",
    prices: [8.5, 12, 16],
    tag: "Local favourite",
  },
  {
    id: "merguez",
    name: "Merguez",
    ar: "مرقاز",
    description: "House merguez, roasted peppers, harissa.",
    prices: [8.5, 12.5, 16.5],
    spicy: true,
  },
  {
    id: "vegetarienne",
    name: "Végétarienne",
    ar: "نباتية",
    description: "Courgette, aubergine, peppers, olives, tomato.",
    prices: [7.5, 11, 15],
    veg: true,
  },
  {
    id: "pepperoni",
    name: "Pepperoni",
    ar: "بيبروني",
    description: "Beef pepperoni, mozzarella, chilli oil.",
    prices: [9, 13, 17.5],
    spicy: true,
  },
  {
    id: "mer",
    name: "Fruits de mer",
    ar: "ثمار البحر",
    description: "Shrimp, calamari, garlic, parsley, lemon.",
    prices: [12, 16, 21],
    tag: "Saturday",
  },
];

export const money = (n: number) =>
  n.toLocaleString("en-US", {
    minimumFractionDigits: 3,
    maximumFractionDigits: 3,
  });

export const HOURS = [
  ["Monday", "11:00 — 23:00"],
  ["Tuesday", "11:00 — 23:00"],
  ["Wednesday", "11:00 — 23:00"],
  ["Thursday", "11:00 — 23:00"],
  ["Friday", "11:00 — 00:30"],
  ["Saturday", "11:00 — 00:30"],
  ["Sunday", "12:00 — 23:00"],
] as const;
