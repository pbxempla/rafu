import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Account | Rafu Calcutta" };

export default function AccountPage() {
  return (
    <main className="site-container flex flex-col items-center py-24 text-center">
      <h1 className="font-serif text-3xl md:text-4xl">Accounts are coming soon</h1>
      <p className="mt-4 max-w-md text-neutral-600">
        For now you can shop and check out as a guest. If you need help with an order, get in touch and we will look into it.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/collections/all" className="rounded bg-black px-10 py-4 text-sm uppercase tracking-[0.2em] text-white transition-colors hover:bg-[#C2080C]">
          Continue shopping
        </Link>
        <Link href="/contact" className="rounded border border-black px-10 py-4 text-sm uppercase tracking-[0.2em] transition-colors hover:bg-black hover:text-white">
          Contact us
        </Link>
      </div>
    </main>
  );
}
