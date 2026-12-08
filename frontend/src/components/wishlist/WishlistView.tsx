"use client";

import Link from "next/link";
import { ProductCard } from "@/components/product/ProductCard";
import { Reveal } from "@/components/Reveal";
import type { Product } from "@/lib/products";
import { useWishlist, wishlist } from "@/lib/wishlist";

export function WishlistView({ products }: { products: Product[] }) {
  const { ids } = useWishlist();
  const saved = products.filter((p) => ids.includes(p.id));

  return (
    <main className="site-container pb-6">
      <header className="py-10 text-center md:py-14">
        <h1 className="font-serif text-3xl tracking-[0.04em] md:text-5xl">Your wishlist</h1>
        {saved.length > 0 && (
          <p className="mt-3 text-sm text-neutral-500">
            {saved.length} saved {saved.length === 1 ? "piece" : "pieces"} ·{" "}
            <button type="button" onClick={() => wishlist.clear()} className="underline underline-offset-4 hover:text-black">
              Clear all
            </button>
          </p>
        )}
      </header>

      {saved.length === 0 ? (
        <div className="mx-auto flex max-w-md flex-col items-center py-10 text-center">
          <p className="font-serif text-2xl">Nothing saved yet</p>
          <p className="mt-3 text-neutral-600">Tap the heart on any piece to save it here for later.</p>
          <Link href="/collections/all" className="mt-8 rounded bg-black px-10 py-4 text-sm uppercase tracking-[0.2em] text-white transition-colors hover:bg-[#C2080C]">
            Browse the collection
          </Link>
        </div>
      ) : (
        <ul className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4">
          {saved.map((p, i) => (
            <Reveal as="li" key={p.id} delay={(i % 4) * 90}>
              <ProductCard product={p} />
            </Reveal>
          ))}
        </ul>
      )}
    </main>
  );
}
