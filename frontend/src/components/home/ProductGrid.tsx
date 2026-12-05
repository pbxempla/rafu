"use client";

import { useReadyToShip } from "@/components/ReadyToShipContext";
import { mockProducts } from "@/lib/products";

const inr = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });

export function ProductGrid() {
  const { readyToShip } = useReadyToShip();
  const items = readyToShip ? mockProducts.filter((p) => p.readyToShip) : mockProducts;
  return (
    <section className="mx-auto max-w-[1440px] px-6 py-10">
      <div className="mb-6 flex items-baseline justify-between">
        <h2 className="text-lg uppercase tracking-widest">{readyToShip ? "Ready to ship" : "Latest arrivals"}</h2>
        <span className="text-sm text-neutral-500">{items.length} products</span>
      </div>
      <ul className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4">
        {items.map((p) => (
          <li key={p.id}>
            <div className={`relative aspect-[3/4] ${p.tone}`}>
              {p.readyToShip && (
                <span className="absolute left-2 top-2 bg-white px-2 py-0.5 text-[10px] uppercase tracking-wide">
                  Ready to ship
                </span>
              )}
            </div>
            <p className="mt-2 text-sm">{p.name}</p>
            <p className="text-sm text-neutral-500">{inr.format(p.price)}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
