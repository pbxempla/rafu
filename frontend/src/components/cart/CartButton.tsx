"use client";

import { cart, useCart } from "@/lib/cart";

export function CartButton() {
  const { count } = useCart();
  return (
    <button type="button" aria-label={`Bag, ${count} item${count === 1 ? "" : "s"}`} onClick={() => cart.openDrawer()} className="relative">
      <svg viewBox="0 0 24 24" className="h-6 w-6 fill-none stroke-current stroke-[1.5]" aria-hidden>
        <path d="M5 8h14l-1 12H6L5 8Z" />
        <path d="M9 8a3 3 0 0 1 6 0" />
      </svg>
      {count > 0 && (
        <span className="absolute -right-2 -top-2 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-[#762826] px-1 text-[10px] text-white">
          {count}
        </span>
      )}
    </button>
  );
}
