"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { CartLine } from "@/components/cart/CartLine";
import { useCart } from "@/lib/cart";
import { formatINR } from "@/lib/format";
import { shipping } from "@/lib/site";

const field = "w-full border border-neutral-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-black";

export default function CheckoutPage() {
  const { items, subtotal } = useCart();
  const [notice, setNotice] = useState(false);
  const fee = subtotal === 0 || subtotal >= shipping.freeAbove ? 0 : shipping.flatFee;

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setNotice(true);
  };

  if (items.length === 0) {
    return (
      <main className="site-container flex flex-col items-center py-24 text-center">
        <h1 className="font-serif text-3xl">Your bag is empty</h1>
        <p className="mt-3 text-neutral-500">Add something beautiful to check out.</p>
        <Link href="/" className="mt-8 bg-black px-10 py-4 text-sm uppercase tracking-[0.2em] text-white hover:bg-[#762826]">
          Continue shopping
        </Link>
      </main>
    );
  }

  return (
    <main className="site-container py-8 md:py-12">
      <h1 className="mb-8 font-serif text-3xl uppercase tracking-[0.06em]">Checkout</h1>
      <div className="grid gap-10 md:grid-cols-[1.3fr_1fr] md:gap-16">
        <form onSubmit={submit} className="space-y-10">
          <fieldset className="space-y-4">
            <legend className="mb-4 text-xs uppercase tracking-[0.2em]">Contact</legend>
            <input required type="email" name="email" autoComplete="email" placeholder="Email" aria-label="Email" className={field} />
            <input required type="tel" name="phone" autoComplete="tel" placeholder="Phone number" aria-label="Phone number" className={field} />
          </fieldset>

          <fieldset className="space-y-4">
            <legend className="mb-4 text-xs uppercase tracking-[0.2em]">Shipping address</legend>
            <div className="grid gap-4 sm:grid-cols-2">
              <input required name="first" autoComplete="given-name" placeholder="First name" aria-label="First name" className={field} />
              <input required name="last" autoComplete="family-name" placeholder="Last name" aria-label="Last name" className={field} />
            </div>
            <input required name="address" autoComplete="address-line1" placeholder="Address" aria-label="Address" className={field} />
            <input name="address2" autoComplete="address-line2" placeholder="Apartment, suite, etc. (optional)" aria-label="Address line 2" className={field} />
            <div className="grid gap-4 sm:grid-cols-3">
              <input required name="city" autoComplete="address-level2" placeholder="City" aria-label="City" className={field} />
              <input required name="state" autoComplete="address-level1" placeholder="State" aria-label="State" className={field} />
              <input required name="pin" inputMode="numeric" pattern="[0-9]{6}" autoComplete="postal-code" placeholder="PIN code" aria-label="PIN code" className={field} />
            </div>
          </fieldset>

          <fieldset>
            <legend className="mb-4 text-xs uppercase tracking-[0.2em]">Payment</legend>
            <p className="border border-dashed border-neutral-300 p-4 text-sm text-neutral-500">
              Payment options will appear here once the payment gateway is connected.
            </p>
          </fieldset>

          <div>
            <button type="submit" className="w-full bg-black py-4 text-sm uppercase tracking-[0.2em] text-white transition-colors hover:bg-[#762826]">
              Place order · {formatINR(subtotal + fee)}
            </button>
            {notice && (
              <p role="status" className="mt-4 border border-[#762826]/30 bg-[#762826]/5 p-4 text-sm text-[#762826]">
                Orders can&apos;t be placed yet: the store backend and payment gateway aren&apos;t connected. Your details and bag are still saved.
              </p>
            )}
          </div>
        </form>

        <aside className="h-fit bg-neutral-50 p-6 md:sticky md:top-28" aria-label="Order summary">
          <h2 className="mb-2 text-xs uppercase tracking-[0.2em]">Order summary</h2>
          <ul className="divide-y divide-neutral-200">
            {items.map((i) => (
              <CartLine key={i.key} item={i} />
            ))}
          </ul>
          <dl className="space-y-2 border-t border-neutral-200 pt-5 text-sm">
            <div className="flex justify-between">
              <dt>Subtotal</dt>
              <dd>{formatINR(subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt>Shipping</dt>
              <dd>{fee === 0 ? "Free" : formatINR(fee)}</dd>
            </div>
            <div className="flex justify-between border-t border-neutral-200 pt-3 text-base">
              <dt>Total</dt>
              <dd>{formatINR(subtotal + fee)}</dd>
            </div>
          </dl>
        </aside>
      </div>
    </main>
  );
}
