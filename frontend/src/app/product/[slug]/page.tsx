import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductCard } from "@/components/product/ProductCard";
import { ProductView } from "@/components/product/ProductView";
import { Reveal } from "@/components/Reveal";
import { fetchProductBySlug, fetchRelatedProducts } from "@/lib/wc";

export const instant = false;

export async function generateMetadata({ params }: PageProps<"/product/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = await fetchProductBySlug(slug);
  return p ? { title: `${p.name} | Rafu Calcutta`, description: p.description } : {};
}

export default async function ProductPage({ params }: PageProps<"/product/[slug]">) {
  const { slug } = await params;
  const product = await fetchProductBySlug(slug);
  if (!product) notFound();
  const related = await fetchRelatedProducts(product);

  return (
    <main className="site-container pb-6 pt-6 md:pt-10">
      <nav aria-label="Breadcrumb" className="mb-6 text-xs uppercase tracking-[0.15em] text-neutral-500">
        <Link href="/" className="hover:text-black">Home</Link>
        <span className="mx-2">/</span>
        <Link href={`/collections/${product.categorySlug}`} className="hover:text-black">{product.category}</Link>
        <span className="mx-2">/</span>
        <span className="text-black">{product.name}</span>
      </nav>

      <ProductView product={product} variant="page" />

      {related.length > 0 && (
        <section className="mt-20" aria-labelledby="related-heading">
          <Reveal>
            <h2 id="related-heading" className="mb-8 text-center font-serif text-2xl uppercase tracking-[0.06em]">You may also like</h2>
          </Reveal>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4">
            {related.map((p, i) => (
              <Reveal as="li" key={p.id} delay={i * 90}>
                <ProductCard product={p} />
              </Reveal>
            ))}
          </ul>
        </section>
      )}
    </main>
  );
}
