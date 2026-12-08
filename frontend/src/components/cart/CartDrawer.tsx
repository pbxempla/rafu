"use client";

import Link from "next/link";
import { useEffect } from "react";
import { cart, useCart } from "@/lib/cart";
import { formatINR } from "@/lib/format";
import { CartLine } from "./CartLine";
import { FreeShippingBar } from "./FreeShippingBar";

export function CartDrawer() {
  const { items, open, subtotal } = useCart();

  useEffect(() => {
    if (!open) return;
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && cart.closeDrawer();
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className={`fixed inset-0 z-[65] ${open ? "" : "pointer-events-none"}`} aria-hidden={!open} data-lenis-prevent>
      <div onClick={() => cart.closeDrawer()} className={`absolute inset-0 bg-black/50 transition-opacity duration-500 ${open ? "opacity-100" : "opacity-0"}`} />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Shopping bag"
        className={`absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-white transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] ${open ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-neutral-200 px-5">
          <h2 className="text-xs uppercase tracking-[0.25em]">Your bag</h2>
          <button type="button" aria-label="Close bag" onClick={() => cart.closeDrawer()} className="-mr-2 flex h-11 w-11 items-center justify-center">
            <svg viewBox="0 0 24 24" className="h-6 w-6 fill-none stroke-current stroke-[1.5]" aria-hidden>
              <path d="m6 6 12 12M18 6 6 18" />
            </svg>
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-5 px-6 text-center">
            <p className="font-serif text-2xl">Your bag is empty</p>
            <button type="button" onClick={() => cart.closeDrawer()} className="rounded border border-black px-8 py-3 text-xs uppercase tracking-[0.2em] hover:bg-black hover:text-white">
              Continue shopping
            </button>
          </div>
        ) : (
          <>
            <div className="shrink-0 border-b border-neutral-100 px-5 py-4">
              <FreeShippingBar subtotal={subtotal} />
            </div>
            <ul className="flex-1 divide-y divide-neutral-100 overflow-y-auto overscroll-contain px-5">
              {items.map((i) => (
                <CartLine key={i.key} item={i} onNavigate={() => cart.closeDrawer()} />
              ))}
            </ul>
            <div className="shrink-0 border-t border-neutral-200 bg-neutral-50 px-5 py-5">
              <p className="flex justify-between text-sm">
                <span>Subtotal</span>
                <span className="tabular-nums">{formatINR(subtotal)}</span>
              </p>
              <p className="mt-1 text-xs text-neutral-500">Shipping and taxes are calculated at checkout.</p>
              <Link href="/checkout" onClick={() => cart.closeDrawer()} className="rounded mt-4 block bg-black py-4 text-center text-sm uppercase tracking-[0.2em] text-white transition-colors hover:bg-[#C2080C]">
                Checkout
              </Link>
              <Link href="/cart" onClick={() => cart.closeDrawer()} className="mt-3 block text-center text-sm underline underline-offset-4">
                View bag
              </Link>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
