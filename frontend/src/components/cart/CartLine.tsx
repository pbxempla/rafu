"use client";

import Link from "next/link";
import { cart, type CartItem } from "@/lib/cart";
import { formatINR } from "@/lib/format";
import { ProductArt } from "@/components/product/ProductArt";

export function CartLine({ item, onNavigate }: { item: CartItem; onNavigate?: () => void }) {
  return (
    <li className="flex gap-4 py-5">
      <Link href={`/product/${item.slug}`} onClick={onNavigate} className="w-20 shrink-0">
        <ProductArt product={{ art: item.art, name: item.name }} hex={item.colourHex} className="aspect-[3/4]" />
      </Link>
      <div className="flex min-w-0 flex-1 flex-col text-sm">
        <Link href={`/product/${item.slug}`} onClick={onNavigate} className="leading-snug hover:underline">
          {item.name}
        </Link>
        <p className="mt-1 text-xs text-neutral-500">
          {item.colour} · {item.size}
        </p>
        <div className="mt-auto flex items-center justify-between pt-3">
          <div className="rounded overflow-hidden flex items-center border border-neutral-300">
            <button type="button" aria-label="Decrease quantity" onClick={() => cart.setQty(item.key, item.qty - 1)} className="h-8 w-8 hover:bg-neutral-100">
              −
            </button>
            <span className="w-7 text-center text-xs tabular-nums">{item.qty}</span>
            <button type="button" aria-label="Increase quantity" onClick={() => cart.setQty(item.key, item.qty + 1)} className="h-8 w-8 hover:bg-neutral-100">
              +
            </button>
          </div>
          <span className="tabular-nums">{formatINR(item.price * item.qty)}</span>
        </div>
        <button type="button" onClick={() => cart.remove(item.key)} className="mt-2 self-start text-xs text-neutral-500 underline underline-offset-4 hover:text-black">
          Remove
        </button>
      </div>
    </li>
  );
}
