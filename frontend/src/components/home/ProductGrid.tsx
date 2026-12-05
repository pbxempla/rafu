"use client";

import { ProductCard } from "@/components/product/ProductCard";
import { Reveal } from "@/components/Reveal";
import { useReadyToShip } from "@/components/ReadyToShipContext";
import { products } from "@/lib/products";

export function ProductGrid() {
  const { readyToShip } = useReadyToShip();
  const items = readyToShip ? products.filter((p) => p.readyToShip) : products;
  return (
    <section className="site-container py-10">
      <Reveal className="mb-6 flex items-baseline justify-between">
        <h2 className="text-lg uppercase tracking-[0.08em]">{readyToShip ? "Ready to ship" : "Latest arrivals"}</h2>
        <span className="text-sm text-neutral-500">{items.length} products</span>
      </Reveal>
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
