import type { Metadata } from "next";
import Link from "next/link";
import { ProductCard } from "@/components/product/ProductCard";
import { Reveal } from "@/components/Reveal";
import { products } from "@/lib/products";

// The query comes from the URL, so this page renders on demand.
export const instant = false;
export const metadata: Metadata = { title: "Search | Rafu Calcutta" };

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9 ]/g, " ");

export default async function SearchPage({ searchParams }: PageProps<"/search">) {
  const sp = await searchParams;
  const raw = sp.q;
  const q = (Array.isArray(raw) ? raw[0] : raw)?.trim() ?? "";
  const terms = norm(q).split(/\s+/).filter(Boolean);
  const results = terms.length
    ? products.filter((p) => {
        const hay = norm([p.name, p.category, p.description, p.art, ...p.colours.map((c) => c.name)].join(" "));
        return terms.every((t) => hay.includes(t));
      })
    : [];

  return (
    <main className="site-container pb-6">
      <header className="py-10 text-center md:py-14">
        <h1 className="font-serif text-3xl tracking-[0.04em] md:text-5xl">{q ? `Results for “${q}”` : "Search"}</h1>
        {q && <p className="mt-3 text-sm text-neutral-500">{results.length} {results.length === 1 ? "product" : "products"}</p>}
      </header>

      {results.length > 0 ? (
        <ul className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4">
          {results.map((p, i) => (
            <Reveal as="li" key={p.id} delay={(i % 4) * 90}>
              <ProductCard product={p} />
            </Reveal>
          ))}
        </ul>
      ) : (
        <div className="mx-auto max-w-md py-10 text-center">
          <p className="font-serif text-2xl">{q ? "Nothing matches that search" : "What are you looking for?"}</p>
          <p className="mt-3 text-neutral-600">{q ? "Check the spelling, or try a broader word like “saree” or “dress”." : "Type a product, fabric or colour in the search box."}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3 text-sm">
            {[["Jamdani sarees", "jamdani-sarees"], ["Gamcha dresses", "gamcha-dresses"], ["New arrivals", "new"], ["Bestsellers", "bestsellers"]].map(([l, s]) => (
              <Link key={s} href={`/collections/${s}`} className="rounded border border-neutral-300 px-5 py-2.5 transition-colors hover:border-black">
                {l}
              </Link>
            ))}
          </div>
        </div>
      )}
    </main>
  );
}
