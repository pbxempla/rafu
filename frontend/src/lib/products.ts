// Placeholder catalogue. Swap for WooCommerce (products + variations) later; keep this shape.
export type Colour = { name: string; hex: string };
export type Size = { label: string; inStock: boolean };

export type Product = {
  id: number;
  slug: string;
  name: string;
  category: string;
  categorySlug: string;
  price: number;
  compareAt?: number;
  readyToShip: boolean;
  audience?: "women" | "men" | "unisex";
  bestseller?: boolean;
  isNew?: boolean;
  art: "jamdani" | "gamcha";
  colours: Colour[];
  sizes: Size[];
  /** Real photos per colour name (put files in /public/products). Placeholder art is used when absent. */
  images?: Record<string, string[]>;
  description: string;
  details: string[];
  care: string[];
};

const apparel = (out: string[] = []): Size[] =>
  ["XS", "S", "M", "L", "XL", "XXL"].map((label) => ({ label, inStock: !out.includes(label) }));
const oneSize: Size[] = [{ label: "Free size", inStock: true }];

const care = ["Dry clean recommended", "Wash separately in cold water if needed", "Iron on low heat on the reverse"];

const baseProducts: Product[] = [
  {
    id: 1,
    slug: "jamdani-saree-indigo",
    name: "Jamdani Saree — Indigo",
    category: "Jamdani sarees",
    categorySlug: "jamdani-sarees",
    price: 14500,
    readyToShip: true,
    art: "jamdani",
    colours: [
      { name: "Indigo", hex: "#232b4d" },
      { name: "Ivory", hex: "#efe6d3" },
      { name: "Maroon", hex: "#762826" },
    ],
    sizes: oneSize,
    description:
      "A fine muslin jamdani saree with hand-loomed motifs, woven thread by thread. Light, breathable and made to be worn for years.",
    details: ["Handwoven jamdani muslin", "6.3 m saree, blouse piece included", "Made in Bengal"],
    care,
  },
  {
    id: 2,
    slug: "jamdani-saree-ivory",
    name: "Jamdani Saree — Ivory",
    category: "Jamdani sarees",
    categorySlug: "jamdani-sarees",
    price: 16800,
    compareAt: 18500,
    readyToShip: false,
    art: "jamdani",
    colours: [
      { name: "Ivory", hex: "#efe6d3" },
      { name: "Sage", hex: "#6f8470" },
    ],
    sizes: oneSize,
    description: "An airy ivory jamdani with a finely woven floral border. Made to order; allow extra time for the loom.",
    details: ["Handwoven jamdani muslin", "6.3 m saree, blouse piece included", "Made to order"],
    care,
  },
  {
    id: 3,
    slug: "gamcha-wrap-dress",
    name: "Gamcha Wrap Dress",
    category: "Gamcha dresses",
    categorySlug: "gamcha-dresses",
    price: 6200,
    readyToShip: true,
    art: "gamcha",
    colours: [
      { name: "Red check", hex: "#a3302b" },
      { name: "Indigo check", hex: "#2c3563" },
    ],
    sizes: apparel(["XS", "XXL"]),
    description: "Calcutta's everyday gamcha check, cut as a flattering wrap dress in soft handloom cotton.",
    details: ["Handloom cotton gamcha", "Wrap silhouette with tie waist", "Midi length"],
    care: ["Machine wash cold, gentle cycle", "Wash dark colours separately", "Line dry in shade"],
  },
  {
    id: 4,
    slug: "gamcha-co-ord-set",
    name: "Gamcha Co-ord Set",
    category: "Co-ord sets",
    categorySlug: "co-ord-sets",
    price: 7400,
    readyToShip: false,
    art: "gamcha",
    colours: [
      { name: "Rose check", hex: "#c46a6a" },
      { name: "Teal check", hex: "#2f6b66" },
    ],
    sizes: apparel(["XL"]),
    description: "A relaxed shirt and trouser set in gamcha cotton. Dress it up or down.",
    details: ["Handloom cotton gamcha", "Two-piece: shirt and trousers", "Relaxed fit"],
    care: ["Machine wash cold, gentle cycle", "Line dry in shade"],
  },
  {
    id: 5,
    slug: "gamcha-kurta-set",
    name: "Gamcha Kurta Set",
    category: "Kurta sets",
    categorySlug: "kurta-sets",
    price: 5800,
    readyToShip: true,
    art: "gamcha",
    colours: [
      { name: "Maroon check", hex: "#762826" },
      { name: "Charcoal check", hex: "#3d3b3b" },
    ],
    sizes: apparel(),
    description: "A straight kurta with matching pants in a classic gamcha weave.",
    details: ["Handloom cotton gamcha", "Kurta, pants", "Side pockets"],
    care: ["Machine wash cold, gentle cycle", "Line dry in shade"],
  },
  {
    id: 6,
    slug: "jamdani-stole",
    name: "Jamdani Stole",
    category: "Dupattas & stoles",
    categorySlug: "dupattas-stoles",
    price: 3200,
    readyToShip: false,
    art: "jamdani",
    colours: [
      { name: "Teal", hex: "#2f6b66" },
      { name: "Blush", hex: "#e3b8b0" },
    ],
    sizes: oneSize,
    description: "A featherlight jamdani stole woven with a subtle all-over motif.",
    details: ["Handwoven jamdani cotton", "2.2 m × 0.7 m"],
    care,
  },
  {
    id: 7,
    slug: "jamdani-dupatta",
    name: "Jamdani Dupatta",
    category: "Dupattas & stoles",
    categorySlug: "dupattas-stoles",
    price: 4100,
    readyToShip: true,
    art: "jamdani",
    colours: [
      { name: "Saffron", hex: "#d98a2b" },
      { name: "Indigo", hex: "#232b4d" },
    ],
    sizes: oneSize,
    description: "A handwoven jamdani dupatta that lifts a plain outfit instantly.",
    details: ["Handwoven jamdani cotton", "2.4 m × 0.9 m"],
    care,
  },
  {
    id: 8,
    slug: "gamcha-shirt-dress",
    name: "Gamcha Shirt Dress",
    category: "Gamcha dresses",
    categorySlug: "gamcha-dresses",
    price: 6900,
    readyToShip: false,
    art: "gamcha",
    colours: [
      { name: "Sky check", hex: "#5f8fb4" },
      { name: "Red check", hex: "#a3302b" },
    ],
    sizes: apparel(["S", "M"]),
    description: "A breezy shirt dress with a tie belt, in soft gamcha cotton.",
    details: ["Handloom cotton gamcha", "Belted shirt dress", "Knee length"],
    care: ["Machine wash cold, gentle cycle", "Line dry in shade"],
  },
  {
    id: 9,
    slug: "jamdani-saree-maroon-border",
    name: "Jamdani Saree — Maroon Border",
    category: "Jamdani sarees",
    categorySlug: "jamdani-sarees",
    price: 15200,
    readyToShip: true,
    art: "jamdani",
    colours: [
      { name: "Maroon", hex: "#762826" },
      { name: "Forest", hex: "#1f3a33" },
    ],
    sizes: oneSize,
    description: "A jamdani saree with a bold woven border and a quiet, all-over motif.",
    details: ["Handwoven jamdani muslin", "6.3 m saree, blouse piece included", "Made in Bengal"],
    care,
  },
  {
    id: 10,
    slug: "gamcha-kurta-set-mens",
    name: "Gamcha Kurta Set — Men",
    category: "Kurta sets",
    categorySlug: "kurta-sets",
    price: 6400,
    readyToShip: true,
    art: "gamcha",
    colours: [
      { name: "Indigo check", hex: "#2c3563" },
      { name: "Olive check", hex: "#6b6b3a" },
    ],
    sizes: apparel(["XS"]),
    description: "A relaxed men's kurta with matching pyjamas in handloom gamcha cotton.",
    details: ["Handloom cotton gamcha", "Kurta, pyjamas", "Regular fit"],
    care: ["Machine wash cold, gentle cycle", "Line dry in shade"],
  },
  {
    id: 11,
    slug: "gamcha-tiered-dress",
    name: "Gamcha Tiered Dress",
    category: "Gamcha dresses",
    categorySlug: "gamcha-dresses",
    price: 7800,
    compareAt: 8900,
    readyToShip: false,
    art: "gamcha",
    colours: [
      { name: "Rose check", hex: "#c46a6a" },
      { name: "Red check", hex: "#a3302b" },
    ],
    sizes: apparel(),
    description: "A tiered, flowing dress in gamcha cotton with a gathered waist.",
    details: ["Handloom cotton gamcha", "Tiered silhouette", "Maxi length"],
    care: ["Machine wash cold, gentle cycle", "Line dry in shade"],
  },
  {
    id: 12,
    slug: "jamdani-dupatta-blush",
    name: "Jamdani Dupatta — Blush",
    category: "Dupattas & stoles",
    categorySlug: "dupattas-stoles",
    price: 4600,
    readyToShip: false,
    art: "jamdani",
    colours: [
      { name: "Blush", hex: "#e3b8b0" },
      { name: "Ivory", hex: "#efe6d3" },
    ],
    sizes: oneSize,
    description: "A soft blush jamdani dupatta with a fine woven border.",
    details: ["Handwoven jamdani cotton", "2.4 m × 0.9 m"],
    care,
  },
];

const flags: Record<number, Partial<Product>> = {
  1: { bestseller: true, audience: "women" },
  2: { isNew: true, audience: "women" },
  3: { bestseller: true, audience: "women" },
  4: { isNew: true, audience: "unisex" },
  5: { bestseller: true, audience: "unisex" },
  6: { audience: "women" },
  7: { bestseller: true, audience: "women" },
  8: { isNew: true, audience: "women" },
  9: { isNew: true, audience: "women" },
  10: { audience: "men", isNew: true },
  11: { audience: "women" },
  12: { audience: "women", isNew: true },
};
export const products: Product[] = baseProducts.map((p) => ({ ...p, ...flags[p.id] }));

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const getRelated = (p: Product, n = 4) =>
  [...products.filter((x) => x.id !== p.id && x.categorySlug === p.categorySlug), ...products.filter((x) => x.id !== p.id && x.categorySlug !== p.categorySlug)].slice(0, n);
