import "server-only";
import { WP_URL } from "./wc";

export type WpPage = {
  id: number;
  slug: string;
  title: { rendered: string };
  content: { rendered: string };
  excerpt: { rendered: string };
};

export async function fetchWpPage(slug: string): Promise<{ title: string; html: string } | null> {
  try {
    const res = await fetch(`${WP_URL}/wp-json/wp/v2/pages?slug=${encodeURIComponent(slug)}`, {
      next: { revalidate: 120 },
    });
    if (!res.ok) return null;
    const pages = (await res.json()) as WpPage[];
    if (!pages.length) return null;
    return {
      title: pages[0].title.rendered,
      html: pages[0].content.rendered,
    };
  } catch {
    return null;
  }
}

export async function fetchWpPosts(perPage = 10): Promise<WpPage[]> {
  try {
    const res = await fetch(`${WP_URL}/wp-json/wp/v2/posts?per_page=${perPage}`, {
      next: { revalidate: 120 },
    });
    if (!res.ok) return [];
    return (await res.json()) as WpPage[];
  } catch {
    return [];
  }
}
