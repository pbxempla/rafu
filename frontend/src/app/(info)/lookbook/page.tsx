import type { Metadata } from "next";
import Link from "next/link";
import { ProductArt } from "@/components/product/ProductArt";
import { Reveal } from "@/components/Reveal";
import { PageHeader } from "@/components/info/Prose";
import { products } from "@/lib/products";

export const metadata: Metadata = { title: "Lookbook | Rafu Calcutta" };

export default function Page() {
  const picks = products.filter((p) => p.bestseller || p.isNew).slice(0, 6);
  return (
    <>
      <PageHeader title="Lookbook" intro="Pieces we are wearing now." />
      <ul className="grid grid-cols-2 gap-4 lg:grid-cols-3">
        {picks.map((p, i) => (
          <Reveal as="li" key={p.id} delay={(i % 3) * 90} className={i % 4 === 0 ? "lg:row-span-2" : ""}>
            <Link href={`/product/${p.slug}`} className="group block">
              <div className="overflow-hidden rounded">
                <ProductArt
                  product={p}
                  hex={p.colours[0].hex}
                  view={i % 4}
                  className={`${i % 4 === 0 ? "aspect-[3/5]" : "aspect-[3/4]"} transition-transform duration-[900ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-105`}
                />
              </div>
              <p className="mt-3 text-sm">{p.name}</p>
            </Link>
          </Reveal>
        ))}
      </ul>
    </>
  );
}
