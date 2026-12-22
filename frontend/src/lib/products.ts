// Product shape shared by the app. Products themselves come from WooCommerce (see lib/wc.ts).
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
