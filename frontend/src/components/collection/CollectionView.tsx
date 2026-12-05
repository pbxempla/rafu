"use client";

import { useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { ProductCard } from "@/components/product/ProductCard";
import { useReadyToShip } from "@/components/ReadyToShipContext";
import { Reveal } from "@/components/Reveal";
import type { Product } from "@/lib/products";

const PRICE_BUCKETS = [
  { id: "u5", label: "Under ₹5,000", test: (n: number) => n < 5000 },
  { id: "5-10", label: "₹5,000 – ₹10,000", test: (n: number) => n >= 5000 && n <= 10000 },
  { id: "o10", label: "Above ₹10,000", test: (n: number) => n > 10000 },
];

const SORTS = [
  { id: "featured", label: "Featured" },
  { id: "new", label: "Newest" },
  { id: "low", label: "Price: low to high" },
  { id: "high", label: "Price: high to low" },
];

type Filters = { sizes: string[]; colours: string[]; price: string | null };
const toggle = (arr: string[], v: string) => (arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);

function FilterPanel({
  products,
  filters,
  setFilters,
}: {
  products: Product[];
  filters: Filters;
  setFilters: (f: Filters) => void;
}) {
  const { readyToShip, setReadyToShip } = useReadyToShip();
  const sizes = useMemo(() => {
    const order = ["XS", "S", "M", "L", "XL", "XXL", "Free size"];
    const set = new Set(products.flatMap((p) => p.sizes.filter((s) => s.inStock).map((s) => s.label)));
    return order.filter((s) => set.has(s));
  }, [products]);
  const colours = useMemo(() => {
    const m = new Map<string, string>();
    products.forEach((p) => p.colours.forEach((c) => m.set(c.name, c.hex)));
    return [...m.entries()];
  }, [products]);

  const h = "mb-3 text-xs uppercase tracking-[0.2em]";
  return (
    <div className="space-y-8">
      <button
        type="button"
        role="switch"
        aria-checked={readyToShip}
        onClick={() => setReadyToShip(!readyToShip)}
        className="flex w-full items-center justify-between text-sm uppercase tracking-wide"
      >
        Ready to ship
        <span className={`relative h-5 w-9 rounded-full transition-colors ${readyToShip ? "bg-[#762826]" : "bg-neutral-300"}`}>
          <span className={`absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition-all ${readyToShip ? "left-[18px]" : "left-0.5"}`} />
        </span>
      </button>

      {sizes.length > 0 && (
        <fieldset>
          <legend className={h}>Size</legend>
          <div className="flex flex-wrap gap-2">
            {sizes.map((s) => (
              <button
                key={s}
                type="button"
                aria-pressed={filters.sizes.includes(s)}
                onClick={() => setFilters({ ...filters, sizes: toggle(filters.sizes, s) })}
                className={`rounded min-w-11 border px-3 py-2 text-sm transition ${filters.sizes.includes(s) ? "border-black bg-black text-white" : "border-neutral-300 hover:border-black"}`}
              >
                {s}
              </button>
            ))}
          </div>
        </fieldset>
      )}

      <fieldset>
        <legend className={h}>Colour</legend>
        <ul className="space-y-2">
          {colours.map(([name, hex]) => (
            <li key={name}>
              <label className="flex cursor-pointer items-center gap-3 text-sm">
                <input
                  type="checkbox"
                  checked={filters.colours.includes(name)}
                  onChange={() => setFilters({ ...filters, colours: toggle(filters.colours, name) })}
                  className="peer sr-only"
                />
                <span className="h-5 w-5 rounded-full border border-black/20 ring-offset-2 peer-checked:ring-1 peer-checked:ring-black peer-focus-visible:ring-2 peer-focus-visible:ring-black" style={{ backgroundColor: hex }} />
                {name}
              </label>
            </li>
          ))}
        </ul>
      </fieldset>

      <fieldset>
        <legend className={h}>Price</legend>
        <ul className="space-y-2">
          {PRICE_BUCKETS.map((b) => (
            <li key={b.id}>
              <label className="flex cursor-pointer items-center gap-3 text-sm">
                <input type="radio" name="price" checked={filters.price === b.id} onChange={() => setFilters({ ...filters, price: b.id })} className="accent-black" />
                {b.label}
              </label>
            </li>
          ))}
        </ul>
      </fieldset>
    </div>
  );
}

export function CollectionView({ products }: { products: Product[] }) {
  const { readyToShip, setReadyToShip } = useReadyToShip();
  const [filters, setFilters] = useState<Filters>({ sizes: [], colours: [], price: null });
  const [sort, setSort] = useState("featured");
  const [drawer, setDrawer] = useState(false);

  const items = useMemo(() => {
    const bucket = PRICE_BUCKETS.find((b) => b.id === filters.price);
    const out = products.filter(
      (p) =>
        (!readyToShip || p.readyToShip) &&
        (!filters.sizes.length || p.sizes.some((s) => s.inStock && filters.sizes.includes(s.label))) &&
        (!filters.colours.length || p.colours.some((c) => filters.colours.includes(c.name))) &&
        (!bucket || bucket.test(p.price)),
    );
    if (sort === "low") out.sort((a, b) => a.price - b.price);
    if (sort === "high") out.sort((a, b) => b.price - a.price);
    if (sort === "new") out.sort((a, b) => b.id - a.id);
    return out;
  }, [products, filters, sort, readyToShip]);

  const active = filters.sizes.length + filters.colours.length + (filters.price ? 1 : 0) + (readyToShip ? 1 : 0);
  const clear = () => {
    setFilters({ sizes: [], colours: [], price: null });
    setReadyToShip(false);
  };

  const sortSelect = (
    <label className="flex items-center gap-3 text-sm">
      <span className="text-xs uppercase tracking-[0.2em] text-neutral-500 max-md:hidden">Sort</span>
      <select value={sort} onChange={(e) => setSort(e.target.value)} className="rounded border border-neutral-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-black" aria-label="Sort products">
        {SORTS.map((s) => (
          <option key={s.id} value={s.id}>
            {s.label}
          </option>
        ))}
      </select>
    </label>
  );

  return (
    <div className="grid gap-10 md:grid-cols-[220px_1fr] lg:grid-cols-[250px_1fr]">
      <aside className="hidden md:block" aria-label="Filters">
        <div className="sticky top-28 max-h-[calc(100vh-8rem)] overflow-y-auto overscroll-contain pr-2" data-lenis-prevent>
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-xs uppercase tracking-[0.25em]">Filters</h2>
            {active > 0 && (
              <button type="button" onClick={clear} className="text-xs underline underline-offset-4">
                Clear all
              </button>
            )}
          </div>
          <FilterPanel products={products} filters={filters} setFilters={setFilters} />
        </div>
      </aside>

      <div>
        <div className="mb-6 flex items-center justify-between gap-4 border-b border-neutral-200 pb-4">
          <p className="text-sm text-neutral-500" aria-live="polite">
            {items.length} {items.length === 1 ? "product" : "products"}
          </p>
          <div className="flex items-center gap-3">
            <button type="button" onClick={() => setDrawer(true)} className="rounded flex items-center gap-2 border border-neutral-300 px-4 py-2.5 text-sm md:hidden">
              Filter{active > 0 && <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#762826] text-[10px] text-white">{active}</span>}
            </button>
            {sortSelect}
          </div>
        </div>

        {items.length === 0 ? (
          <div className="py-24 text-center">
            <p className="font-serif text-2xl">No products match these filters</p>
            <button type="button" onClick={clear} className="rounded mt-6 border border-black px-8 py-3 text-xs uppercase tracking-[0.2em] hover:bg-black hover:text-white">
              Clear filters
            </button>
          </div>
        ) : (
          <ul className="grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-3">
            {items.map((p, i) => (
              <Reveal as="li" key={p.id} delay={(i % 3) * 90}>
                <ProductCard product={p} />
              </Reveal>
            ))}
          </ul>
        )}
      </div>

      {drawer &&
        createPortal(
          <div className="fixed inset-0 z-[70] md:hidden" data-lenis-prevent>
            <div className="animate-[fade-in_300ms_ease-out] absolute inset-0 bg-black/50" onClick={() => setDrawer(false)} />
            <div role="dialog" aria-modal="true" aria-label="Filters" className="animate-[modal-in_500ms_cubic-bezier(.22,1,.36,1)] rounded-t-md absolute inset-x-0 bottom-0 flex max-h-[88vh] flex-col bg-white">
              <div className="flex items-center justify-between border-b border-neutral-200 px-5 py-4">
                <h2 className="text-xs uppercase tracking-[0.25em]">Filters</h2>
                <button type="button" aria-label="Close filters" onClick={() => setDrawer(false)} className="-mr-2 flex h-10 w-10 items-center justify-center">
                  <svg viewBox="0 0 24 24" className="h-6 w-6 fill-none stroke-current stroke-[1.5]" aria-hidden>
                    <path d="m6 6 12 12M18 6 6 18" />
                  </svg>
                </button>
              </div>
              <div className="flex-1 overflow-y-auto overscroll-contain px-5 py-6">
                <FilterPanel products={products} filters={filters} setFilters={setFilters} />
              </div>
              <div className="grid grid-cols-2 gap-3 border-t border-neutral-200 p-4">
                <button type="button" onClick={clear} className="rounded border border-black py-3.5 text-xs uppercase tracking-[0.2em]">
                  Clear
                </button>
                <button type="button" onClick={() => setDrawer(false)} className="rounded bg-black py-3.5 text-xs uppercase tracking-[0.2em] text-white">
                  Show {items.length}
                </button>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
}
