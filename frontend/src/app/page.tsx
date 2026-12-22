import { Suspense } from "react";
import { BannerSlider } from "@/components/home/BannerSlider";
import { BrowseCategories } from "@/components/home/BrowseCategories";
import { CollectionBanners } from "@/components/home/CollectionBanners";
import { ProductRail } from "@/components/home/ProductRail";
import { PromoBanner } from "@/components/home/PromoBanner";
import { Testimonials } from "@/components/home/Testimonials";
import { VideoSection } from "@/components/home/VideoSection";
import { collections } from "@/lib/collections";
import type { Product } from "@/lib/products";
import { fetchProducts } from "@/lib/wc";

/** Products for a collection, from the live WooCommerce catalogue. */
const pick = (all: Product[], slug: string) => all.filter(collections.find((c) => c.slug === slug)!.match);

async function HomeCatalog() {
  const all = await fetchProducts();

  if (all.length === 0) {
    return (
      <div className="site-container py-16 text-center">
        <p className="font-serif text-xl text-neutral-800">New pieces are arriving soon</p>
        <p className="mt-2 text-sm text-neutral-500">Add products in your WordPress WooCommerce Admin to display them here.</p>
      </div>
    );
  }

  return (
    <>
      <ProductRail id="top-selling" title="Top selling" href="/collections/bestsellers" products={pick(all, "bestsellers")} />
      <PromoBanner title="Handwoven for every occasion" subtitle="Jamdani sarees, loomed in Bengal" cta="Shop jamdani sarees" href="/collections/jamdani-sarees" art="jamdani" hex="#232b4d" />
      <ProductRail id="jamdani-dress" title="Jamdani dresses" href="/collections/jamdani-dresses" products={pick(all, "jamdani-dresses")} limit={8} />
      <CollectionBanners />
      <ProductRail id="new-arrivals" title="New arrivals" href="/collections/new" products={pick(all, "new")} />
      <ProductRail id="gamcha-collection" title="Gamcha collection" href="/collections/gamcha-wear" products={pick(all, "gamcha-wear")} />
      <PromoBanner title="Gamcha, reimagined" subtitle="Dresses, co-ords and kurta sets in everyday checks" cta="Shop gamcha wear" href="/collections/gamcha-wear" art="gamcha" hex="#5a1d1b" />
      <VideoSection />
      <ProductRail id="winter-wear" title="Winter wear" href="/collections/winter-wear" products={pick(all, "winter-wear")} />
      <Testimonials products={all} />
    </>
  );
}

export default function Home() {
  return (
    <main>
      <BannerSlider />
      <BrowseCategories />
      <Suspense fallback={<div className="site-container py-12 text-center text-sm text-neutral-400">Loading store...</div>}>
        <HomeCatalog />
      </Suspense>
    </main>
  );
}
