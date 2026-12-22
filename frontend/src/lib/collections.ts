import { products, type Product } from "./products";

export type Collection = {
  slug: string;
  title: string;
  description: string;
  match: (p: Product) => boolean;
};

const cat = (slug: string) => (p: Product) => p.categorySlug === slug;

export const collections: Collection[] = [
  { slug: "all", title: "All products", description: "The complete Rafu Calcutta store: handwoven jamdani and gamcha wear.", match: () => true },
  { slug: "women", title: "Women", description: "Sarees, dresses, co-ord sets and more, woven and made in Bengal.", match: (p) => p.audience !== "men" },
  { slug: "men", title: "Men", description: "Gamcha kurta sets and relaxed pieces for men.", match: (p) => p.audience === "men" || p.audience === "unisex" },
  { slug: "jamdani", title: "Jamdani", description: "Fine muslin woven by hand, with motifs drawn thread by thread.", match: (p) => p.art === "jamdani" },
  { slug: "gamcha-wear", title: "Gamcha wear", description: "Calcutta's everyday check, reimagined as dresses, co-ords and kurta sets.", match: (p) => p.art === "gamcha" },
  { slug: "jamdani-sarees", title: "Jamdani sarees", description: "Handwoven jamdani sarees in muslin and cotton.", match: cat("jamdani-sarees") },
  { slug: "gamcha-dresses", title: "Gamcha dresses", description: "Wrap, shirt and tiered dresses in soft gamcha cotton.", match: cat("gamcha-dresses") },
  { slug: "co-ord-sets", title: "Co-ord sets", description: "Matching sets in handloom gamcha cotton.", match: cat("co-ord-sets") },
  { slug: "kurta-sets", title: "Kurta sets", description: "Straight kurtas with matching pants.", match: cat("kurta-sets") },
  { slug: "jamdani-dresses", title: "Jamdani dresses", description: "Dresses woven from handloom jamdani cotton.", match: (p) => p.categorySlug === "jamdani-dresses" || (p.art === "jamdani" && /dress/i.test(p.name)) },
  { slug: "winter-wear", title: "Winter wear", description: "Shawls, stoles and jackets for the colder months.", match: (p) => p.categorySlug === "winter-wear" || /winter|shawl|jacket|cape|stole/i.test(p.name) },
  { slug: "dupattas-stoles", title: "Dupattas & stoles", description: "Featherlight jamdani dupattas and stoles.", match: cat("dupattas-stoles") },
  { slug: "gifting", title: "Gifting", description: "Easy, thoughtful gifts: stoles and dupattas.", match: cat("dupattas-stoles") },
  { slug: "bestsellers", title: "Bestsellers", description: "The pieces our customers come back for.", match: (p) => !!p.bestseller },
  { slug: "new", title: "New arrivals", description: "Fresh off the loom.", match: (p) => !!p.isNew },
  { slug: "ready-to-ship", title: "Ready to ship", description: "In stock and dispatched within 24 hours.", match: (p) => p.readyToShip },
  { slug: "sale", title: "Sale", description: "Selected pieces at special prices.", match: (p) => p.compareAt !== undefined },
];

export const getCollection = (slug: string) => collections.find((c) => c.slug === slug);
export const collectionProducts = (c: Collection) => products.filter(c.match);
