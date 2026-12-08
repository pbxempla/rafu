"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { formatINR } from "@/lib/format";

type OrderSummary = {
  id: number;
  number: string;
  status: string;
  date_created: string;
  total: string;
  payment_method_title: string;
  line_items: { id: number; name: string; quantity: number; total: string }[];
};

export default function AccountPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [orders, setOrders] = useState<OrderSummary[] | null>(null);

  async function lookupOrders(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/account/orders?email=${encodeURIComponent(email.trim())}`);
      const data = (await res.json()) as { orders?: OrderSummary[]; error?: string };
      if (!res.ok) throw new Error(data.error || "Could not load orders.");
      setOrders(data.orders ?? []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not load orders.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="site-container py-12 md:py-20">
      <header className="mx-auto max-w-xl text-center">
        <h1 className="font-serif text-3xl md:text-4xl">Your orders &amp; account</h1>
        <p className="mt-3 text-sm text-neutral-600">
          Enter the email address used at checkout to view your WooCommerce order history.
        </p>

        <form onSubmit={lookupOrders} className="mt-8 flex flex-col gap-3 sm:flex-row">
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            aria-label="Email address"
            className="flex-1 rounded border border-neutral-300 bg-white px-4 py-3 text-sm outline-none focus:border-black"
          />
          <button
            type="submit"
            disabled={loading}
            className="rounded bg-black px-8 py-3 text-sm uppercase tracking-[0.2em] text-white transition-colors hover:bg-[#C2080C] disabled:opacity-60"
          >
            {loading ? "Checking..." : "Find orders"}
          </button>
        </form>

        {error && <p className="mt-3 text-sm text-[#C2080C]">{error}</p>}
      </header>

      {orders !== null && (
        <section className="mx-auto mt-12 max-w-2xl">
          {orders.length === 0 ? (
            <div className="rounded-md border border-neutral-200 p-8 text-center">
              <p className="font-serif text-xl">No orders found for {email}</p>
              <Link
                href="/collections/all"
                className="mt-6 inline-block rounded bg-black px-8 py-3 text-xs uppercase tracking-[0.2em] text-white hover:bg-[#C2080C]"
              >
                Start shopping
              </Link>
            </div>
          ) : (
            <ul className="space-y-4">
              {orders.map((o) => (
                <li key={o.id} className="rounded-md border border-neutral-200 p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-200 pb-4">
                    <div>
                      <p className="text-sm font-semibold">Order #{o.number}</p>
                      <p className="text-xs text-neutral-500">
                        {new Date(o.date_created).toLocaleDateString("en-IN", { dateStyle: "medium" })} · {o.payment_method_title}
                      </p>
                    </div>
                    <div className="text-right">
                      <span className="inline-block rounded bg-neutral-100 px-2.5 py-1 text-xs uppercase tracking-wider text-neutral-700">
                        {o.status}
                      </span>
                      <p className="mt-1 text-sm font-medium tabular-nums">{formatINR(Number(o.total))}</p>
                    </div>
                  </div>
                  <ul className="mt-4 space-y-1.5 text-sm text-neutral-600">
                    {o.line_items.map((item) => (
                      <li key={item.id} className="flex justify-between">
                        <span>
                          {item.name} × {item.quantity}
                        </span>
                        <span className="tabular-nums">{formatINR(Number(item.total))}</span>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}
    </main>
  );
}
