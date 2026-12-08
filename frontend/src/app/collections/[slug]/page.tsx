import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CollectionView } from "@/components/collection/CollectionView";
import { collectionProducts, collections, getCollection } from "@/lib/collections";

// Known collections are prerendered; unknown slugs render on demand and 404.
export const instant = false;

export function generateStaticParams() {
  return collections.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/collections/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const c = getCollection(slug);
  return c ? { title: `${c.title} | Rafu Calcutta`, description: c.description } : {};
}

export default async function CollectionPage({ params }: PageProps<"/collections/[slug]">) {
  const { slug } = await params;
  const collection = getCollection(slug);
  if (!collection) notFound();
  const products = collectionProducts(collection);

  return (
    <main className="site-container pb-6">
      <header className="py-10 text-center md:py-14">
        <nav aria-label="Breadcrumb" className="mb-4 text-xs uppercase tracking-[0.15em] text-neutral-500">
          <Link href="/" className="hover:text-black">Home</Link>
          <span className="mx-2">/</span>
          <span className="text-black">{collection.title}</span>
        </nav>
        <h1 className="font-serif text-3xl uppercase tracking-[0.06em] md:text-5xl">{collection.title}</h1>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-neutral-600 md:text-base">{collection.description}</p>
        <span className="mx-auto mt-6 block h-px w-16 bg-[#C2080C]" />
      </header>
      <CollectionView products={products} />
    </main>
  );
}
