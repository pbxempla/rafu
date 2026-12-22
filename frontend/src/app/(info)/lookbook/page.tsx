import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { ProductArt } from "@/components/product/ProductArt";
import { Reveal } from "@/components/Reveal";
import { PageHeader } from "@/components/info/Prose";
import { fetchProducts } from "@/lib/wc";

export const metadata: Metadata = { title: "Lookbook | Rafu Calcutta" };

async function Looks() {
  const all = await fetchProducts();
  const featured = all.filter((p) => p.bestseller || p.isNew);
  const picks = (featured.length >= 6 ? featured : [...featured, ...all.filter((p) => !featured.includes(p))]).slice(0, 6);

  if (picks.length === 0) {
    return <p className="text-neutral-600">New looks are on their way. Check back soon.</p>;
  }

  return (
    <ul className="grid grid-cols-2 gap-4 lg:grid-cols-3">
      {picks.map((p, i) => {
        const tall = i % 4 === 0;
        const img = p.images?.[p.colours[0]?.name]?.[0] ?? p.images?.default?.[0];
        const ratio = tall ? "aspect-[3/5]" : "aspect-[3/4]";
        return (
          <Reveal as="li" key={p.id} delay={(i % 3) * 90} className={tall ? "lg:row-span-2" : ""}>
            <Link href={`/product/${p.slug}`} className="group block">
              <div className="overflow-hidden rounded">
                {img ? (
                  <div className={`relative ${ratio} bg-neutral-100`}>
                    <Image
                      src={img}
                      alt={p.name}
                      fill
                      sizes="(max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-[900ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-105"
                    />
                  </div>
                ) : (
                  <ProductArt
                    product={p}
                    hex={p.colours[0]?.hex ?? "#C2080C"}
                    view={i % 4}
                    className={`${ratio} transition-transform duration-[900ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-105`}
                  />
                )}
              </div>
              <p className="mt-3 text-sm">{p.name}</p>
            </Link>
          </Reveal>
        );
      })}
    </ul>
  );
}

export default function Page() {
  return (
    <>
      <PageHeader title="Lookbook" intro="Pieces we are wearing now." />
      <Suspense fallback={<p className="text-sm text-neutral-400">Loading looks...</p>}>
        <Looks />
      </Suspense>
    </>
  );
}
