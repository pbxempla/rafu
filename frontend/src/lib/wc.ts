import "server-only";
import type { Colour, Product, Size } from "./products";
import { collections, type Collection } from "./collections";

export const WP_URL = (process.env.NEXT_PUBLIC_WP_URL ?? "https://wordpress-b579f.wasmer.app").replace(/\/$/, "");

type WcImage = { id: number; src: string; alt: string; name: string };
type WcCategory = { id: number; name: string; slug: string; description?: string; count?: number };
type WcTag = { id: number; name: string; slug: string };
type WcAttribute = { id: number; name: string; options: string[] };

export type WcProductRaw = {
  id: number;
  name: string;
  slug: string;
  type: "simple" | "variable" | "grouped" | "external";
  status: string;
  featured: boolean;
  description: string;
  short_description: string;
  price: string;
  regular_price: string;
  sale_price: string;
  stock_status: "instock" | "outofstock" | "onbackorder";
  total_sales?: number;
  date_created?: string;
  categories: WcCategory[];
  tags: WcTag[];
  images: WcImage[];
  attributes: WcAttribute[];
};

export type WcOrderRaw = {
  id: number;
  number: string;
  status: string;
  date_created: string;
  total: string;
  currency: string;
  payment_method_title: string;
  line_items: { id: number; name: string; quantity: number; total: string }[];
};

const COLOUR_HEX: Record<string, string> = {
  indigo: "#232b4d",
  ivory: "#efe6d3",
  cream: "#f3ead8",
  maroon: "#762826",
  red: "#C2080C",
  crimson: "#C2080C",
  sage: "#6f8470",
  green: "#3e5c45",
  olive: "#556b2f",
  black: "#1a1a1a",
  charcoal: "#2f2f2f",
  white: "#f8f6f0",
  blush: "#e3b8b0",
  pink: "#d99b9b",
  mustard: "#c9972b",
  yellow: "#d9a441",
  blue: "#2f4f7f",
  navy: "#1c2841",
  rust: "#a44a2a",
  terracotta: "#b3563c",
  beige: "#d8c8b0",
  brown: "#5c4033",
};

function stripHtml(html: string): string {
  return html
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&#8217;|&rsquo;/g, "'")
    .replace(/&#8220;|&#8221;|&ldquo;|&rdquo;/g, '"')
    .replace(/\s+/g, " ")
    .trim();
}

function colourHex(name: string): string {
  const key = name.trim().toLowerCase();
  if (COLOUR_HEX[key]) return COLOUR_HEX[key];
  for (const [k, hex] of Object.entries(COLOUR_HEX)) {
    if (key.includes(k)) return hex;
  }
  return "#762826";
}

/**
 * `newestMs` is the creation time of the newest product in the batch. "New" is measured against it
 * rather than the clock, because reading the current time is not allowed while a page is prerendered.
 */
function mapWcProduct(p: WcProductRaw, newestMs = 0): Product {
  const cat = p.categories?.[0] ?? { name: "Uncategorized", slug: "all" };
  const tagSlugs = new Set((p.tags ?? []).map((t) => t.slug.toLowerCase()));
  const textHaystack = `${p.name} ${cat.slug} ${Array.from(tagSlugs).join(" ")}`.toLowerCase();

  const colourAttr = p.attributes?.find((a) => /colou?r/i.test(a.name));
  const colours: Colour[] =
    colourAttr && colourAttr.options.length > 0
      ? colourAttr.options.map((opt) => ({ name: opt, hex: colourHex(opt) }))
      : [{ name: "Default", hex: "#762826" }];

  const sizeAttr = p.attributes?.find((a) => /size/i.test(a.name));
  const inStock = p.stock_status !== "outofstock";
  const sizes: Size[] =
    sizeAttr && sizeAttr.options.length > 0
      ? sizeAttr.options.map((opt) => ({ label: opt, inStock }))
      : [{ label: "Free size", inStock }];

  const price = Number(p.price || p.regular_price || 0);
  const regular = Number(p.regular_price || 0);
  const sale = Number(p.sale_price || 0);
  const compareAt = sale > 0 && regular > sale ? regular : undefined;

  const imgs = (p.images ?? []).map((img) => img.src).filter(Boolean);
  const images = imgs.length > 0 ? { [colours[0].name]: imgs, default: imgs } : undefined;

  const createdAt = p.date_created ? new Date(p.date_created).getTime() : 0;
  const isRecent = newestMs > 0 && createdAt > newestMs - 30 * 24 * 60 * 60 * 1000;

  return {
    id: p.id,
    slug: p.slug,
    name: p.name,
    category: cat.name,
    categorySlug: cat.slug,
    price,
    compareAt,
    readyToShip: tagSlugs.has("ready-to-ship") || p.stock_status === "instock",
    audience: textHaystack.includes("unisex")
      ? "unisex"
      : textHaystack.includes("men") && !textHaystack.includes("women")
        ? "men"
        : "women",
    bestseller: p.featured || tagSlugs.has("bestseller") || (p.total_sales ?? 0) > 0,
    isNew: tagSlugs.has("new") || isRecent,
    art: textHaystack.includes("gamcha") ? "gamcha" : "jamdani",
    colours,
    sizes,
    images,
    description: stripHtml(p.short_description || p.description || ""),
    details: [cat.name, "Handcrafted in Bengal"].filter(Boolean),
    care: ["Dry clean recommended", "Wash separately in cold water if needed"],
  };
}

/** Server-side WooCommerce REST fetch (v3) using Basic auth with API keys. */
export async function wc<T>(
  path: string,
  params: Record<string, string | number> = {},
  init: RequestInit & { next?: { revalidate?: number; tags?: string[] } } = {},
): Promise<T> {
  const url = new URL(`${WP_URL}/wp-json/wc/v3/${path}`);
  Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, String(v)));

  const key = process.env.WC_CONSUMER_KEY;
  const secret = process.env.WC_CONSUMER_SECRET;
  if (!key || !secret) {
    throw new Error("Missing WC_CONSUMER_KEY or WC_CONSUMER_SECRET");
  }

  const auth = Buffer.from(`${key}:${secret}`).toString("base64");
  const res = await fetch(url, {
    ...init,
    headers: {
      Authorization: `Basic ${auth}`,
      "Content-Type": "application/json",
      ...init.headers,
    },
    next: init.method && init.method !== "GET" ? undefined : { revalidate: 60, ...init.next },
  });
  if (!res.ok) {
    const body = await res.text().catch(() => "");
    throw new Error(`WooCommerce ${res.status} (${path}): ${body.slice(0, 200)}`);
  }
  return res.json() as Promise<T>;
}

export async function fetchProducts(params: Record<string, string | number> = {}): Promise<Product[]> {
  try {
    const raw = await wc<WcProductRaw[]>("products", {
      status: "publish",
      per_page: 100,
      ...params,
    });
    const newest = Math.max(0, ...raw.map((p) => (p.date_created ? new Date(p.date_created).getTime() : 0)));
    return raw.map((p) => mapWcProduct(p, newest));
  } catch (err) {
    console.error("fetchProducts failed:", err);
    return [];
  }
}

export async function fetchProductBySlug(slug: string): Promise<Product | null> {
  try {
    const raw = await wc<WcProductRaw[]>("products", { slug, status: "publish" });
    if (!raw.length) return null;
    return mapWcProduct(raw[0]);
  } catch (err) {
    console.error("fetchProductBySlug failed:", err);
    return null;
  }
}

export async function fetchRelatedProducts(product: Product, count = 4): Promise<Product[]> {
  const all = await fetchProducts({ per_page: 24 });
  return [
    ...all.filter((x) => x.id !== product.id && x.categorySlug === product.categorySlug),
    ...all.filter((x) => x.id !== product.id && x.categorySlug !== product.categorySlug),
  ].slice(0, count);
}

export async function fetchCategories(): Promise<WcCategory[]> {
  try {
    return await wc<WcCategory[]>("products/categories", { per_page: 100, hide_empty: 0 });
  } catch (err) {
    console.error("fetchCategories failed:", err);
    return [];
  }
}

export async function fetchCollectionMeta(slug: string): Promise<Pick<Collection, "slug" | "title" | "description"> | null> {
  const local = collections.find((c) => c.slug === slug);
  if (local) return { slug: local.slug, title: local.title, description: local.description };
  const cats = await fetchCategories();
  const cat = cats.find((c) => c.slug === slug);
  if (!cat) return null;
  return {
    slug: cat.slug,
    title: cat.name,
    description: stripHtml(cat.description || `Explore ${cat.name} from Rafu Calcutta.`),
  };
}

export async function fetchCollectionProducts(slug: string): Promise<Product[]> {
  const all = await fetchProducts();
  const local = collections.find((c) => c.slug === slug);
  if (local) return all.filter(local.match);
  return all.filter((p) => p.categorySlug === slug);
}

export async function fetchCustomerOrders(email: string): Promise<WcOrderRaw[]> {
  try {
    return await wc<WcOrderRaw[]>(
      "orders",
      { search: email, per_page: 20 },
      { cache: "no-store", next: { revalidate: 0 } },
    );
  } catch (err) {
    console.error("fetchCustomerOrders failed:", err);
    return [];
  }
}

export async function createWcOrder(payload: Record<string, unknown>): Promise<WcOrderRaw> {
  return wc<WcOrderRaw>(
    "orders",
    {},
    {
      method: "POST",
      body: JSON.stringify(payload),
      cache: "no-store",
    },
  );
}
