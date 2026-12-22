"use client";

import { ProductCard } from "@/components/product/ProductCard";
import { Reveal } from "@/components/Reveal";
import { useReadyToShip } from "@/components/ReadyToShipContext";
import type { Product } from "@/lib/products";
import { SectionHeader } from "./SectionHeader";

/** A homepage product section. Honours the header's "Ready to ship" switch; hides itself if nothing is left. */
export function ProductRail({ id, title, href, products, limit = 4 }: { id: string; title: string; href: string; products: Product[]; limit?: number }) {
  const { readyToShip } = useReadyToShip();
  const pool = (readyToShip ? products.filter((p) => p.readyToShip) : products).slice(0, limit);
  // Keep rows full: with 4 or more products, drop the stragglers that would sit alone on the last row.
  const items = pool.length >= 4 ? pool.slice(0, pool.length - (pool.length % 4)) : pool;
  if (items.length === 0) return null;
  return (
    <section className="site-container py-8 md:py-12" aria-labelledby={id}>
      <SectionHeader id={id} title={title} href={href} />
      <ul className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4">
        {items.map((p, i) => (
          <Reveal as="li" key={p.id} delay={(i % 4) * 90}>
            <ProductCard product={p} />
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
