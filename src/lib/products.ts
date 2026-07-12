export type Category = "Kitchen" | "Living" | "Textiles";

export type Product = {
  id: string;
  name: string;
  price: number;
  cat: Category;
  isNew: boolean;
  desc: string;
};

export const PRODUCTS: Product[] = [
  {
    id: "p1",
    name: "Ridge Mug",
    price: 24,
    cat: "Kitchen",
    isNew: true,
    desc: "A generously sized stoneware mug with a ridged exterior for grip and a satin glaze that deepens with use. Dishwasher and microwave safe.",
  },
  {
    id: "p2",
    name: "Stack Bowl Set",
    price: 38,
    cat: "Kitchen",
    isNew: true,
    desc: "Four nesting bowls in graduated sizes. The rims are left unglazed to show the raw clay body beneath.",
  },
  {
    id: "p3",
    name: "Arc Table Lamp",
    price: 52,
    cat: "Living",
    isNew: true,
    desc: "A compact table lamp with a curved steel stem and hand-thrown ceramic base. Warm 2700K bulb included.",
  },
  {
    id: "p4",
    name: "Linen Napkin Set",
    price: 18,
    cat: "Textiles",
    isNew: true,
    desc: "Six stonewashed linen napkins that soften with every wash. Woven and sewn in a family-run mill.",
  },
  {
    id: "p5",
    name: "Column Vase",
    price: 45,
    cat: "Living",
    isNew: false,
    desc: "A tall fluted vase inspired by classical columns. Equally at home holding branches or standing empty.",
  },
  {
    id: "p6",
    name: "Board + Knife",
    price: 64,
    cat: "Kitchen",
    isNew: false,
    desc: "An end-grain oak serving board paired with a carbon steel cheese knife. Oiled and ready to use.",
  },
  {
    id: "p7",
    name: "Wool Throw",
    price: 89,
    cat: "Textiles",
    isNew: false,
    desc: "A heavyweight lambswool throw in a subtle herringbone weave. Warm without the bulk.",
  },
  {
    id: "p8",
    name: "Pour-Over Set",
    price: 56,
    cat: "Kitchen",
    isNew: false,
    desc: "A ceramic dripper and matching carafe for slow mornings. Brews two generous cups.",
  },
  {
    id: "p9",
    name: "Peg Rail",
    price: 32,
    cat: "Living",
    isNew: false,
    desc: "A solid ash peg rail with five turned pegs. Mounts with hidden fixings; hardware included.",
  },
  {
    id: "p10",
    name: "Bath Sheet",
    price: 42,
    cat: "Textiles",
    isNew: false,
    desc: "An oversized organic cotton bath sheet with a looped weave that stays soft and absorbent.",
  },
  {
    id: "p11",
    name: "Taper Candles ×6",
    price: 16,
    cat: "Living",
    isNew: false,
    desc: "Six hand-dipped beeswax tapers with a slow, clean burn of around eight hours each.",
  },
  {
    id: "p12",
    name: "Salt Cellar",
    price: 22,
    cat: "Kitchen",
    isNew: false,
    desc: "A lidded stoneware cellar that keeps flaky salt within arm's reach of the stove.",
  },
];

export const CATEGORIES = ["Kitchen", "Living", "Textiles"] as const;
export const FILTERS = ["All", ...CATEGORIES] as const;
export type Filter = (typeof FILTERS)[number];

export const SORTS = [
  { key: "featured", label: "Featured" },
  { key: "low", label: "Price ↑" },
  { key: "high", label: "Price ↓" },
] as const;
export type SortKey = (typeof SORTS)[number]["key"];

export type Variant = { name: string; hex: string };
export const VARIANTS: Variant[] = [
  { name: "Oat", hex: "#d9d2c3" },
  { name: "Moss", hex: "#7d8b71" },
  { name: "Charcoal", hex: "#3b3c39" },
];

export const FREE_SHIP_THRESHOLD = 60;
export const STANDARD_SHIPPING = 4.95;

/** Local optimised image for a product / hero / about shot. */
export const img = (key: string): string => `/img/${key}.webp`;

// Category tiles reuse a representative product photo, matching the mock.
const CAT_IMG: Record<Category, string> = { Kitchen: "p8", Living: "p6", Textiles: "p7" };
export const catImg = (c: Category): string => img(CAT_IMG[c]);

export const productById = (id: string): Product | undefined => PRODUCTS.find((p) => p.id === id);

export const newArrivals = (): Product[] => PRODUCTS.filter((p) => p.isNew);

export const countInCategory = (c: Category): number => PRODUCTS.filter((p) => p.cat === c).length;

export function filterAndSort(filter: Filter, sort: SortKey): Product[] {
  const items = PRODUCTS.filter((p) => filter === "All" || p.cat === filter);
  if (sort === "low") return [...items].sort((a, b) => a.price - b.price);
  if (sort === "high") return [...items].sort((a, b) => b.price - a.price);
  return items;
}

export function relatedTo(product: Product): Product[] {
  const sameCat = PRODUCTS.filter((p) => p.id !== product.id && p.cat === product.cat);
  const otherCat = PRODUCTS.filter((p) => p.id !== product.id && p.cat !== product.cat);
  return [...sameCat, ...otherCat].slice(0, 4);
}

export function searchProducts(query: string): Product[] {
  const q = query.trim().toLowerCase();
  if (!q) return PRODUCTS.slice(0, 5);
  return PRODUCTS.filter((p) => `${p.name} ${p.cat}`.toLowerCase().includes(q));
}

export const COLLECTIONS: { name: Category; blurb: string }[] = [
  {
    name: "Kitchen",
    blurb:
      "Tools and tableware for cooking slowly and eating well — stoneware, oak, and carbon steel.",
  },
  {
    name: "Living",
    blurb: "Lighting, storage, and the small objects that make a room feel finished.",
  },
  { name: "Textiles", blurb: "Linen, lambswool, and organic cotton — woven at family-run mills." },
];

export type JournalPost = { tag: string; title: string; date: string; read: string; img: string };
export const JOURNAL_POSTS: JournalPost[] = [
  {
    tag: "MAKERS",
    title: "Inside the studio: article headline goes here",
    date: "Jun 2026",
    read: "6 min read",
    img: img("p9"),
  },
  {
    tag: "GUIDES",
    title: "How to care for stoneware — a placeholder guide",
    date: "May 2026",
    read: "4 min read",
    img: img("p1"),
  },
  {
    tag: "STORIES",
    title: "Why we only order in small batches",
    date: "Apr 2026",
    read: "5 min read",
    img: img("p6"),
  },
];
