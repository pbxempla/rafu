"use client";

import { Reveal } from "@/components/Reveal";
import { useReadyToShip } from "@/components/ReadyToShipContext";
import { mockProducts } from "@/lib/products";

const inr = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });

export function ProductGrid() {
  const { readyToShip } = useReadyToShip();
  const items = readyToShip ? mockProducts.filter((p) => p.readyToShip) : mockProducts;
  return (
    <section className="site-container py-10">
      <Reveal className="mb-6 flex items-baseline justify-between">
        <h2 className="text-lg uppercase tracking-widest">{readyToShip ? "Ready to ship" : "Latest arrivals"}</h2>
        <span className="text-sm text-neutral-500">{items.length} products</span>
      </Reveal>
      <ul className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4">
        {items.map((p, i) => (
          <Reveal as="li" key={p.id} delay={(i % 4) * 90}>
            <div className="overflow-hidden">
              <div className={`relative aspect-[3/4] transition-transform duration-[900ms] ease-[cubic-bezier(.22,1,.36,1)] hover:scale-105 ${p.tone}`}>
              {p.readyToShip && (
                <span className="absolute left-2 top-2 bg-white px-2 py-0.5 text-[10px] uppercase tracking-wide">
                  Ready to ship
                </span>
              )}
              </div>
            </div>
            <p className="mt-2 text-sm">{p.name}</p>
            <p className="text-sm text-neutral-500">{inr.format(p.price)}</p>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
