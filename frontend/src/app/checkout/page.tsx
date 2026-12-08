"use client";

import Link from "next/link";
import { useRef, useState, type FormEvent, type ReactNode } from "react";
import { CartLine } from "@/components/cart/CartLine";
import { cart, useCart } from "@/lib/cart";
import { formatINR } from "@/lib/format";
import { STATES } from "@/lib/india";
import { paymentMethods } from "@/lib/site";
import { totals } from "@/lib/totals";

type Values = Record<string, string>;
const RULES: Record<string, (v: string) => string | null> = {
  email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? null : "Enter a valid email address."),
  phone: (v) => (/^[6-9]\d{9}$/.test(v.replace(/\s/g, "")) ? null : "Enter a 10-digit mobile number."),
  first: (v) => (v.trim() ? null : "Enter your first name."),
  last: (v) => (v.trim() ? null : "Enter your last name."),
  address: (v) => (v.trim().length >= 5 ? null : "Enter your street address."),
  city: (v) => (v.trim() ? null : "Enter your city."),
  state: (v) => (v ? null : "Choose your state."),
  pin: (v) => (/^\d{6}$/.test(v) ? null : "Enter a 6-digit PIN code."),
};
const ORDER = Object.keys(RULES);

const input = (bad: boolean) =>
  `rounded w-full border bg-white px-4 py-3.5 text-sm outline-none transition focus:border-black ${bad ? "border-[#b3261e]" : "border-neutral-300"}`;

function Field({ id, label, error, children }: { id: string; label: string; error?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-xs uppercase tracking-[0.15em] text-neutral-600">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-sm text-[#b3261e]">
          {error}
        </p>
      )}
    </div>
  );
}

function Summary({ rows }: { rows: ReactNode }) {
  return <div>{rows}</div>;
}

export default function CheckoutPage() {
  const { items, subtotal } = useCart();
  const { fee, total } = totals(subtotal);
  const [values, setValues] = useState<Values>({ state: "" });
  const [errors, setErrors] = useState<Values>({});
  const [payment, setPayment] = useState(paymentMethods[0].id);
  const [terms, setTerms] = useState(false);
  const [termsError, setTermsError] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [orderDone, setOrderDone] = useState<{ orderNumber: string; status: string } | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const madeToOrder = items.some((i) => i.readyToShip === false);

  const set = (k: string, v: string) => setValues((s) => ({ ...s, [k]: v }));
  const check = (k: string) => setErrors((e) => ({ ...e, [k]: RULES[k]?.(values[k] ?? "") ?? "" }));
  const props = (k: string) => ({
    id: k,
    name: k,
    value: values[k] ?? "",
    onChange: (e: { target: { value: string } }) => set(k, e.target.value),
    onBlur: () => check(k),
    "aria-invalid": !!errors[k],
    "aria-describedby": errors[k] ? `${k}-error` : undefined,
    className: input(!!errors[k]),
  });

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const next: Values = {};
    ORDER.forEach((k) => {
      const m = RULES[k](values[k] ?? "");
      if (m) next[k] = m;
    });
    setErrors(next);
    setTermsError(!terms);
    const first = ORDER.find((k) => next[k]);
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`#${first}`)?.focus();
      setSubmitError(null);
      return;
    }
    if (!terms) return;

    setSubmitting(true);
    setSubmitError(null);
    try {
      const res = await fetch("/api/wc/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          billing: {
            first_name: values.first,
            last_name: values.last,
            email: values.email,
            phone: values.phone,
            address_1: values.address,
            address_2: values.apartment ?? "",
            city: values.city,
            state: values.state,
            postcode: values.pin,
            country: "IN",
          },
          paymentMethod: payment,
          items: items.map((i) => ({
            productId: i.productId,
            qty: i.qty,
            size: i.size,
            colour: i.colour,
          })),
        }),
      });
      const data = (await res.json()) as {
        orderNumber?: string;
        status?: string;
        redirectUrl?: string | null;
        error?: string;
      };
      if (!res.ok) {
        throw new Error(data.error || "Could not place order. Please try again.");
      }
      cart.clear();
      if (data.redirectUrl) {
        window.location.href = data.redirectUrl;
        return;
      }
      setOrderDone({
        orderNumber: data.orderNumber || "Confirmed",
        status: data.status || "processing",
      });
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : "Could not place order.");
    } finally {
      setSubmitting(false);
    }
  };

  if (orderDone) {
    return (
      <main className="site-container flex flex-col items-center py-24 text-center">
        <p className="text-xs uppercase tracking-[0.2em] text-[#C2080C]">Order confirmed</p>
        <h1 className="mt-3 font-serif text-3xl md:text-4xl">Thank you for your order</h1>
        <p className="mt-4 max-w-md text-neutral-600">
          Order <span className="font-medium text-black">#{orderDone.orderNumber}</span> has been placed ({orderDone.status}).
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/account" className="rounded bg-black px-8 py-4 text-sm uppercase tracking-[0.2em] text-white hover:bg-[#C2080C]">
            View orders
          </Link>
          <Link href="/collections/all" className="rounded border border-black px-8 py-4 text-sm uppercase tracking-[0.2em] hover:bg-black hover:text-white">
            Continue shopping
          </Link>
        </div>
      </main>
    );
  }

  if (items.length === 0) {
    return (
      <main className="site-container flex flex-col items-center py-24 text-center">
        <h1 className="font-serif text-3xl md:text-4xl">Your bag is empty</h1>
        <p className="mt-3 text-neutral-500">Add something to your bag to check out.</p>
        <Link href="/collections/all" className="rounded mt-8 bg-black px-10 py-4 text-sm uppercase tracking-[0.2em] text-white hover:bg-[#C2080C]">
          Shop all products
        </Link>
      </main>
    );
  }

  const summaryRows = (
    <>
      <ul className="divide-y divide-neutral-200">
        {items.map((i) => (
          <CartLine key={i.key} item={i} />
        ))}
      </ul>
      <dl className="space-y-2 border-t border-neutral-200 pt-5 text-sm tabular-nums">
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
          <dd>{formatINR(total)}</dd>
        </div>
      </dl>
      <Link href="/cart" className="mt-4 inline-block text-sm underline underline-offset-4">
        Edit bag
      </Link>
    </>
  );

  const h = "mb-5 text-xs uppercase tracking-[0.2em]";

  return (
    <main className="site-container py-8 md:py-12">
      <h1 className="mb-8 font-serif text-3xl tracking-[0.04em] md:text-4xl">Checkout</h1>

      <details className="rounded-md mb-8 bg-neutral-50 md:hidden">
        <summary className="flex cursor-pointer list-none items-center justify-between p-5 text-sm">
          <span>Show order summary</span>
          <span>{formatINR(total)}</span>
        </summary>
        <div className="px-5 pb-5">
          <Summary rows={summaryRows} />
        </div>
      </details>

      <div className="grid gap-12 md:grid-cols-[1.3fr_1fr] md:gap-16">
        <form ref={formRef} onSubmit={submit} noValidate className="space-y-12">
          <fieldset className="space-y-4">
            <legend className={h}>Contact</legend>
            <Field id="email" label="Email" error={errors.email}>
              <input {...props("email")} type="email" autoComplete="email" inputMode="email" />
            </Field>
            <Field id="phone" label="Mobile number" error={errors.phone}>
              <div className="flex [&>:first-child]:rounded-r-none [&>:last-child]:rounded-l-none">
                <span className="flex items-center rounded-l border border-r-0 border-neutral-300 bg-neutral-50 px-4 text-sm text-neutral-600">+91</span>
                <input {...props("phone")} type="tel" autoComplete="tel-national" inputMode="numeric" maxLength={10} />
              </div>
            </Field>
          </fieldset>

          <fieldset className="space-y-4">
            <legend className={h}>Delivery address</legend>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field id="first" label="First name" error={errors.first}>
                <input {...props("first")} autoComplete="given-name" />
              </Field>
              <Field id="last" label="Last name" error={errors.last}>
                <input {...props("last")} autoComplete="family-name" />
              </Field>
            </div>
            <Field id="address" label="Address" error={errors.address}>
              <input {...props("address")} autoComplete="address-line1" />
            </Field>
            <Field id="address2" label="Apartment, landmark (optional)">
              <input id="address2" name="address2" value={values.address2 ?? ""} onChange={(e) => set("address2", e.target.value)} autoComplete="address-line2" className={input(false)} />
            </Field>
            <div className="grid gap-4 sm:grid-cols-3">
              <Field id="city" label="City" error={errors.city}>
                <input {...props("city")} autoComplete="address-level2" />
              </Field>
              <Field id="state" label="State" error={errors.state}>
                <select {...props("state")} autoComplete="address-level1">
                  <option value="">Select</option>
                  {STATES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </Field>
              <Field id="pin" label="PIN code" error={errors.pin}>
                <input {...props("pin")} autoComplete="postal-code" inputMode="numeric" maxLength={6} />
              </Field>
            </div>
          </fieldset>

          <fieldset>
            <legend className={h}>Delivery</legend>
            <div className="rounded-md border border-black p-5 text-sm">
              <p className="flex justify-between">
                <span>Standard delivery</span>
                <span>{fee === 0 ? "Free" : formatINR(fee)}</span>
              </p>
              <p className="mt-1 text-neutral-500">
                {madeToOrder ? "Ready-to-ship items go out within 24 hours. Made-to-order items ship in 2–3 weeks." : "Dispatched within 24 hours."}
              </p>
            </div>
          </fieldset>

          <fieldset>
            <legend className={h}>Payment</legend>
            <div className="rounded-md overflow-hidden divide-y divide-neutral-200 border border-neutral-300">
              {paymentMethods.map((m) => (
                <label key={m.id} className={`flex cursor-pointer items-start gap-4 p-5 text-sm ${payment === m.id ? "bg-neutral-50" : ""}`}>
                  <input type="radio" name="payment" value={m.id} checked={payment === m.id} onChange={() => setPayment(m.id)} className="mt-1 accent-black" />
                  <span>
                    <span className="block">{m.label}</span>
                    <span className="block text-neutral-500">{m.note}</span>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          <div className="space-y-4">
            <Field id="notes" label="Order notes (optional)">
              <textarea id="notes" name="notes" rows={3} value={values.notes ?? ""} onChange={(e) => set("notes", e.target.value)} placeholder="Gift message, delivery instructions" className={input(false)} />
            </Field>
            <label className="flex cursor-pointer items-start gap-3 text-sm">
              <input
                type="checkbox"
                checked={terms}
                onChange={(e) => {
                  setTerms(e.target.checked);
                  if (e.target.checked) setTermsError(false);
                }}
                aria-invalid={termsError}
                className="mt-0.5 h-4 w-4 accent-black"
              />
              <span>
                I agree to the <Link href="/terms" className="underline underline-offset-4">terms</Link> and the <Link href="/returns" className="underline underline-offset-4">returns policy</Link>.
              </span>
            </label>
            {termsError && <p className="text-sm text-[#b3261e]">Agree to the terms to place your order.</p>}
          </div>

          <div>
            <button
              type="submit"
              disabled={submitting}
              className="rounded w-full bg-black py-4 text-sm uppercase tracking-[0.2em] text-white transition-colors hover:bg-[#C2080C] disabled:opacity-60"
            >
              {submitting ? "Placing order..." : `Place order · ${formatINR(total)}`}
            </button>
            {submitError && (
              <p role="alert" className="mt-4 border border-[#C2080C]/30 bg-[#C2080C]/5 p-4 text-sm text-[#C2080C]">
                {submitError}
              </p>
            )}
          </div>
        </form>

        <aside className="rounded-md hidden h-fit bg-neutral-50 p-8 md:sticky md:top-28 md:block" aria-label="Order summary">
          <h2 className="mb-2 text-xs uppercase tracking-[0.2em]">Order summary</h2>
          <Summary rows={summaryRows} />
        </aside>
      </div>
    </main>
  );
}
