"use client";

import Link from "next/link";
import { FreeShippingBar } from "@/components/cart/FreeShippingBar";
import { ProductArt } from "@/components/product/ProductArt";
import { ProductCard } from "@/components/product/ProductCard";
import { Reveal } from "@/components/Reveal";
import { cart, useCart, type CartItem } from "@/lib/cart";
import { formatINR } from "@/lib/format";
import type { Product } from "@/lib/products";
import { totals } from "@/lib/totals";

function Stepper({ item }: { item: CartItem }) {
  return (
    <div className="rounded overflow-hidden inline-flex items-center border border-neutral-300">
      <button type="button" aria-label={`Decrease quantity of ${item.name}`} onClick={() => cart.setQty(item.key, item.qty - 1)} className="h-10 w-10 hover:bg-neutral-100">
        −
      </button>
      <span className="w-9 text-center text-sm tabular-nums" aria-live="polite">
        {item.qty}
      </span>
      <button type="button" aria-label={`Increase quantity of ${item.name}`} onClick={() => cart.setQty(item.key, item.qty + 1)} className="h-10 w-10 hover:bg-neutral-100">
        +
      </button>
    </div>
  );
}

/** `products` is the live catalogue, used only for the "You may also like" row. */
export function CartView({ products }: { products: Product[] }) {
  const { items, count, subtotal } = useCart();
  const { fee, total } = totals(subtotal);
  const inBag = new Set(items.map((i) => i.productId));
  const suggestions = products.filter((p) => !inBag.has(p.id)).slice(0, 4);

  if (items.length === 0) {
    return (
      <main className="site-container flex flex-col items-center py-24 text-center">
        <h1 className="font-serif text-3xl md:text-4xl">Your bag is empty</h1>
        <p className="mt-3 max-w-sm text-neutral-500">When you add something, it will show up here.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/collections/all" className="rounded bg-black px-10 py-4 text-sm uppercase tracking-[0.2em] text-white hover:bg-[#C2080C]">
            Shop all products
          </Link>
          <Link href="/collections/ready-to-ship" className="rounded border border-black px-10 py-4 text-sm uppercase tracking-[0.2em] hover:bg-black hover:text-white">
            Ready to ship
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="site-container pb-6 pt-8 md:pt-12">
      <h1 className="mb-8 font-serif text-3xl tracking-[0.04em] md:text-4xl">
        Your bag <span className="text-neutral-400">({count})</span>
      </h1>

      <div className="grid gap-10 md:grid-cols-[1.6fr_1fr] md:gap-14">
        <section aria-label="Items in your bag">
          <div className="rounded-md mb-6 bg-neutral-50 p-5">
            <FreeShippingBar subtotal={subtotal} />
          </div>

          <div className="hidden grid-cols-[1fr_130px_110px] gap-6 border-b border-neutral-200 pb-3 text-xs uppercase tracking-[0.2em] text-neutral-500 md:grid">
            <span>Product</span>
            <span>Quantity</span>
            <span className="text-right">Total</span>
          </div>

          <ul className="divide-y divide-neutral-200">
            {items.map((i) => (
              <li key={i.key} className="grid grid-cols-[96px_1fr] gap-x-5 gap-y-4 py-6 md:grid-cols-[1fr_130px_110px] md:items-center md:gap-x-6">
                <div className="flex gap-5 max-md:contents">
                  <Link href={`/product/${i.slug}`} className="w-24 shrink-0 max-md:col-start-1 max-md:row-span-2">
                    <ProductArt product={{ art: i.art, name: i.name }} hex={i.colourHex} className="aspect-[3/4]" />
                  </Link>
                  <div className="min-w-0 text-sm max-md:col-start-2">
                    <Link href={`/product/${i.slug}`} className="text-base leading-snug hover:underline">
                      {i.name}
                    </Link>
                    <p className="mt-1 text-neutral-500">
                      {i.colour} · {i.size}
                    </p>
                    <p className="mt-1 text-neutral-500">{formatINR(i.price)} each</p>
                    <button type="button" onClick={() => cart.remove(i.key)} className="mt-3 text-xs text-neutral-500 underline underline-offset-4 hover:text-black">
                      Remove
                    </button>
                  </div>
                </div>
                <div className="max-md:col-start-2 max-md:flex max-md:items-center max-md:justify-between">
                  <Stepper item={i} />
                  <span className="md:hidden">{formatINR(i.price * i.qty)}</span>
                </div>
                <p className="hidden text-right tabular-nums md:block">{formatINR(i.price * i.qty)}</p>
              </li>
            ))}
          </ul>

          <Link href="/collections/all" className="mt-4 inline-block text-sm underline underline-offset-4">
            Continue shopping
          </Link>
        </section>

        <aside className="rounded-md h-fit bg-neutral-50 p-6 md:sticky md:top-28 md:p-8" aria-label="Order summary">
          <h2 className="mb-5 text-xs uppercase tracking-[0.2em]">Order summary</h2>
          <dl className="space-y-3 text-sm tabular-nums">
            <div className="flex justify-between">
              <dt>Subtotal</dt>
              <dd>{formatINR(subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt>Shipping</dt>
              <dd>{fee === 0 ? "Free" : formatINR(fee)}</dd>
            </div>
            <div className="flex justify-between border-t border-neutral-200 pt-4 text-base">
              <dt>Total</dt>
              <dd>{formatINR(total)}</dd>
            </div>
          </dl>
          <p className="mt-2 text-xs text-neutral-500">Inclusive of all taxes.</p>
          <Link href="/checkout" className="rounded mt-6 block bg-black py-4 text-center text-sm uppercase tracking-[0.2em] text-white transition-colors hover:bg-[#C2080C]">
            Checkout
          </Link>
          <ul className="mt-6 space-y-2 border-t border-neutral-200 pt-5 text-xs text-neutral-500">
            <li>Easy returns within 7 days</li>
            <li>Custom fitting available on request</li>
            <li>24x7 customer support</li>
          </ul>
        </aside>
      </div>

      {suggestions.length > 0 && (
        <section className="mt-20" aria-labelledby="more-heading">
        <h2 id="more-heading" className="mb-8 text-center font-serif text-2xl tracking-[0.06em]">
          You may also like
        </h2>
        <ul className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4">
          {suggestions.map((p, i) => (
            <Reveal as="li" key={p.id} delay={i * 90}>
              <ProductCard product={p} />
            </Reveal>
          ))}
        </ul>
      </section>
      )}
    </main>
  );
}
