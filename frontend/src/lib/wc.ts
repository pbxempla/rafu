import "server-only";

const WP_URL = process.env.NEXT_PUBLIC_WP_URL ?? "http://localhost:8080";

export type Product = {
  id: number;
  name: string;
  slug: string;
  price: string;
  images: { src: string; alt: string }[];
};

/** Server-side WooCommerce REST fetch (v3) using Basic auth with API keys. */
export async function wc<T>(
  path: string,
  params: Record<string, string | number> = {},
  init: RequestInit & { next?: { revalidate?: number; tags?: string[] } } = {},
): Promise<T> {
  const url = new URL(`${WP_URL}/wp-json/wc/v3/${path}`);
  Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, String(v)));
  const auth = Buffer.from(
    `${process.env.WC_CONSUMER_KEY}:${process.env.WC_CONSUMER_SECRET}`,
  ).toString("base64");
  const res = await fetch(url, {
    ...init,
    headers: { Authorization: `Basic ${auth}`, ...init.headers },
    next: { revalidate: 60, ...init.next },
  });
  if (!res.ok) throw new Error(`WooCommerce ${res.status}: ${path}`);
  return res.json() as Promise<T>;
}

export const getProducts = () => wc<Product[]>("products", { per_page: 12 });
