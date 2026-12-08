"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { cart } from "@/lib/cart";
import { formatINR } from "@/lib/format";
import type { Product } from "@/lib/products";
import { WishlistTextButton } from "@/components/wishlist/WishlistButton";
import { ProductArt } from "./ProductArt";

const VIEWS = [0, 1, 2, 3];

/** Gallery + variant selection + add to bag / buy now. Used by the product page and the quick-view modal. */
export function ProductView({
  product,
  variant,
  onNavigate,
}: {
  product: Product;
  variant: "page" | "modal";
  /** Called before navigating away (e.g. to close the modal). */
  onNavigate?: () => void;
}) {
  const router = useRouter();
  const [colour, setColour] = useState(product.colours[0]);
  const [size, setSize] = useState<string | null>(product.sizes.length === 1 ? product.sizes[0].label : null);
  const [qty, setQty] = useState(1);
  const [view, setView] = useState(0);
  const [error, setError] = useState(false);

  const discount = product.compareAt ? Math.round((1 - product.price / product.compareAt) * 100) : 0;
  const page = variant === "page";
  const galleryImgs = product.images?.[colour.name] ?? product.images?.default ?? [];
  const slideCount = galleryImgs.length > 0 ? galleryImgs.length : VIEWS.length;
  const activeView = Math.min(view, Math.max(0, slideCount - 1));

  const line = () => {
    if (!size) {
      setError(true);
      return null;
    }
    return {
      productId: product.id,
      slug: product.slug,
      name: product.name,
      price: product.price,
      colour: colour.name,
      colourHex: colour.hex,
      art: product.art,
      size,
      qty,
      readyToShip: product.readyToShip,
    };
  };

  const addToBag = () => {
    const l = line();
    if (!l) return;
    cart.add(l);
    onNavigate?.();
    cart.openDrawer();
  };
  const buyNow = () => {
    const l = line();
    if (!l) return;
    cart.add(l);
    onNavigate?.();
    router.push("/checkout");
  };

  return (
    <div className={`grid gap-6 ${page ? "md:grid-cols-[1.15fr_1fr] md:gap-12" : "md:grid-cols-2 md:gap-8"}`}>
      {/* gallery */}
      <div className={`flex gap-3 ${page ? "" : "md:gap-2"} max-md:flex-col-reverse`}>
        <ul className={`flex gap-2 md:flex-col ${page ? "" : "max-md:hidden"}`} aria-label="Product images">
          {Array.from({ length: slideCount }, (_, v) => (
            <li key={v}>
              <button
                type="button"
                onClick={() => setView(v)}
                aria-label={`View ${v + 1}`}
                aria-current={activeView === v}
                className={`rounded block w-16 overflow-hidden border border-transparent ring-offset-2 transition ${activeView === v ? "ring-1 ring-black" : "opacity-70 hover:opacity-100"}`}
              >
                {galleryImgs[v] ? (
                  <div className="relative aspect-[4/5] bg-neutral-100">
                    <Image src={galleryImgs[v]} alt={`${product.name} view ${v + 1}`} fill sizes="64px" className="object-cover" />
                  </div>
                ) : (
                  <ProductArt product={product} hex={colour.hex} view={v} className="aspect-[4/5]" />
                )}
              </button>
            </li>
          ))}
        </ul>
        <div className="rounded group relative flex-1 overflow-hidden bg-neutral-100">
          {galleryImgs[activeView] ? (
            <div className={`relative ${page ? "aspect-[4/5]" : "aspect-square md:aspect-[4/5]"}`}>
              <Image
                src={galleryImgs[activeView]}
                alt={product.name}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.04]"
              />
            </div>
          ) : (
            <ProductArt product={product} hex={colour.hex} view={activeView} className={`${page ? "aspect-[4/5]" : "aspect-square md:aspect-[4/5]"} transition-transform duration-[1200ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.04]`} />
          )}
          {product.readyToShip && (
            <span className="rounded-sm absolute left-3 top-3 bg-white px-2.5 py-1 text-[10px] uppercase tracking-[0.15em]">Ready to ship</span>
          )}
        </div>
      </div>

      {/* info */}
      <div className="flex flex-col">
        <p className="text-xs uppercase tracking-[0.25em] text-neutral-500">{product.category}</p>
        <h1 className={`mt-2 font-serif leading-tight ${page ? "text-3xl md:text-4xl" : "text-2xl"}`}>{product.name}</h1>

        <p className="mt-4 flex items-baseline gap-3">
          <span className="text-xl tabular-nums">{formatINR(product.price)}</span>
          {product.compareAt && (
            <>
              <span className="text-neutral-400 line-through">{formatINR(product.compareAt)}</span>
              <span className="text-sm text-[#C2080C]">{discount}% off</span>
            </>
          )}
        </p>
        <p className="mt-1 text-xs text-neutral-500">Inclusive of all taxes</p>

        <fieldset className="mt-7">
          <legend className="mb-3 text-xs uppercase tracking-[0.2em]">
            Colour: <span className="text-neutral-500 normal-case tracking-normal">{colour.name}</span>
          </legend>
          <div className="flex flex-wrap gap-3">
            {product.colours.map((c) => (
              <button
                key={c.name}
                type="button"
                onClick={() => setColour(c)}
                aria-label={c.name}
                aria-pressed={c.name === colour.name}
                title={c.name}
                className={`h-9 w-9 rounded-full border border-black/15 ring-offset-2 transition ${c.name === colour.name ? "ring-1 ring-black" : "hover:ring-1 hover:ring-black/40"}`}
                style={{ backgroundColor: c.hex }}
              />
            ))}
          </div>
        </fieldset>

        <fieldset className="mt-6">
          <legend className="mb-3 flex w-full items-center justify-between text-xs uppercase tracking-[0.2em]">
            <span>
              Size{size && <span className="text-neutral-500 normal-case tracking-normal">: {size}</span>}
            </span>
            {page && (
              <Link href="/size-guide" className="normal-case tracking-normal underline underline-offset-4">
                Size guide
              </Link>
            )}
          </legend>
          <div className="flex flex-wrap gap-2">
            {product.sizes.map((s) => (
              <button
                key={s.label}
                type="button"
                disabled={!s.inStock}
                onClick={() => {
                  setSize(s.label);
                  setError(false);
                }}
                aria-pressed={size === s.label}
                className={`rounded relative min-w-12 border px-4 py-2.5 text-sm transition ${size === s.label ? "border-black bg-black text-white" : "border-neutral-300 hover:border-black"
                  } disabled:cursor-not-allowed disabled:border-neutral-200 disabled:text-neutral-300 disabled:hover:border-neutral-200 ${!s.inStock ? "line-through" : ""
                  }`}
              >
                {s.label}
              </button>
            ))}
          </div>
          {error && (
            <p role="alert" className="mt-3 text-sm text-[#C2080C]">
              Please select a size.
            </p>
          )}
        </fieldset>

        <div className="mt-6 flex items-center gap-5">
          <span className="text-xs uppercase tracking-[0.2em]">Qty</span>
          <div className="rounded overflow-hidden flex items-center border border-neutral-300">
            <button type="button" aria-label="Decrease quantity" onClick={() => setQty((q) => Math.max(1, q - 1))} className="h-11 w-11 text-lg hover:bg-neutral-100">
              −
            </button>
            <span className="w-10 text-center tabular-nums" aria-live="polite">
              {qty}
            </span>
            <button type="button" aria-label="Increase quantity" onClick={() => setQty((q) => Math.min(10, q + 1))} className="h-11 w-11 text-lg hover:bg-neutral-100">
              +
            </button>
          </div>
        </div>

        <div className="mt-7 grid gap-3 sm:grid-cols-2">
          <button type="button" onClick={addToBag} className="rounded border border-black px-6 py-4 text-sm uppercase tracking-[0.2em] transition-colors hover:bg-black hover:text-white">
            Add to bag
          </button>
          <button type="button" onClick={buyNow} className="rounded bg-black px-6 py-4 text-sm uppercase tracking-[0.2em] text-white transition-colors hover:bg-[#C2080C]">
            Buy now
          </button>
        </div>

        <div className="mt-5">
          <WishlistTextButton productId={product.id} name={product.name} />
        </div>

        {!page && (
          <>
            <p className="mt-6 text-sm leading-relaxed text-neutral-600">{product.description}</p>
            <Link href={`/product/${product.slug}`} onClick={onNavigate} className="mt-5 self-start text-sm underline underline-offset-4">
              View full details
            </Link>
          </>
        )}

        {page && (
          <>
            <ul className="mt-8 space-y-2 border-t border-neutral-200 pt-6 text-sm text-neutral-600">
              <li>{product.readyToShip ? "Ready to ship: dispatched within 24 hours" : "Made to order: ships in 2–3 weeks"}</li>
              <li>Free shipping on orders above ₹5,000</li>
              <li>Easy returns within 7 days</li>
            </ul>
            <div className="mt-6 divide-y divide-neutral-200 border-y border-neutral-200">
              {[
                { t: "Description", body: <p>{product.description}</p> },
                { t: "Details", body: <ul className="list-disc space-y-1 pl-5">{product.details.map((d) => <li key={d}>{d}</li>)}</ul> },
                { t: "Care", body: <ul className="list-disc space-y-1 pl-5">{product.care.map((d) => <li key={d}>{d}</li>)}</ul> },
              ].map((s, i) => (
                <details key={s.t} open={i === 0} className="group py-4">
                  <summary className="flex cursor-pointer list-none items-center justify-between text-xs uppercase tracking-[0.2em]">
                    {s.t}
                    <span className="text-lg transition-transform group-open:rotate-45" aria-hidden>
                      +
                    </span>
                  </summary>
                  <div className="mt-3 text-sm leading-relaxed text-neutral-600">{s.body}</div>
                </details>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
