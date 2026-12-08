"use client";

import Link from "next/link";
import { ProductCard } from "@/components/product/ProductCard";
import { Reveal } from "@/components/Reveal";
import { useReadyToShip } from "@/components/ReadyToShipContext";
import type { Product } from "@/lib/products";

export function ProductGrid({ products }: { products: Product[] }) {
  const { readyToShip } = useReadyToShip();
  const all = readyToShip ? products.filter((p) => p.readyToShip) : products;
  const items = all.slice(0, 8);
  return (
    <section className="site-container pb-12 md:pb-16" aria-labelledby="latest-heading">
      <Reveal className="mb-10 text-center md:mb-14">
        <h2 id="latest-heading" className="font-serif text-2xl uppercase tracking-[0.06em] md:text-4xl">
          {readyToShip ? "Ready to ship" : "Latest arrivals"}
        </h2>
        <span className="mx-auto mt-4 block h-px w-16 bg-[#C2080C]" />
      </Reveal>
      {items.length === 0 ? (
        <div className="mx-auto max-w-md py-8 text-center">
          <p className="font-serif text-xl text-neutral-800">New pieces are arriving soon</p>
          <p className="mt-2 text-sm text-neutral-500">
            Add products in your WordPress WooCommerce Admin to display them here.
          </p>
        </div>
      ) : (
        <>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4">
            {items.map((p, i) => (
              <Reveal as="li" key={p.id} delay={(i % 4) * 90}>
                <ProductCard product={p} />
              </Reveal>
            ))}
          </ul>
          <div className="mt-12 text-center">
            <Link
              href={readyToShip ? "/collections/ready-to-ship" : "/collections/all"}
              className="rounded inline-block border border-black px-10 py-4 text-sm uppercase tracking-[0.2em] transition-colors hover:bg-black hover:text-white"
            >
              View all {all.length} products
            </Link>
          </div>
        </>
      )}
    </section>
  );
}
