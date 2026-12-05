"use client";

import Link from "next/link";
import { useCallback, useState } from "react";
import { formatINR } from "@/lib/format";
import type { Product } from "@/lib/products";
import { ProductArt } from "./ProductArt";
import { QuickViewModal } from "./QuickViewModal";

export function ProductCard({ product }: { product: Product }) {
  const [quick, setQuick] = useState(false);
  const close = useCallback(() => setQuick(false), []);
  const href = `/product/${product.slug}`;

  return (
    <article className="group">
      <div className="relative overflow-hidden">
        <Link href={href} aria-label={product.name} className="block">
          <ProductArt
            product={product}
            hex={product.colours[0].hex}
            className="aspect-[3/4] transition-transform duration-[900ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-105"
          />
        </Link>
        {product.readyToShip && (
          <span className="pointer-events-none absolute left-2 top-2 bg-white px-2 py-0.5 text-[10px] uppercase tracking-wide">Ready to ship</span>
        )}
        <button
          type="button"
          onClick={() => setQuick(true)}
          className="absolute bottom-2 right-2 bg-white/95 px-3 py-2 text-[11px] uppercase tracking-[0.15em] transition-[transform,background-color,color] duration-500 ease-[cubic-bezier(.22,1,.36,1)] hover:bg-black hover:text-white md:inset-x-0 md:bottom-0 md:right-auto md:translate-y-full md:px-0 md:py-3 md:text-xs md:tracking-[0.2em] md:group-hover:translate-y-0 md:group-focus-within:translate-y-0"
        >
          Quick view
        </button>
      </div>
      <Link href={href} className="mt-3 block">
        <p className="text-sm">{product.name}</p>
        <p className="mt-0.5 text-sm tabular-nums text-neutral-500">
          {formatINR(product.price)}
          {product.compareAt && <span className="ml-2 line-through opacity-60">{formatINR(product.compareAt)}</span>}
        </p>
        <ul className="mt-2 flex gap-1.5" aria-label="Colours">
          {product.colours.map((c) => (
            <li key={c.name} title={c.name} className="h-3 w-3 rounded-full border border-black/15" style={{ backgroundColor: c.hex }} />
          ))}
        </ul>
      </Link>
      {quick && <QuickViewModal product={product} onClose={close} />}
    </article>
  );
}
