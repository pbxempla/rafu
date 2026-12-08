import { Suspense } from "react";
import { BannerSlider } from "@/components/home/BannerSlider";
import { BrowseCategories } from "@/components/home/BrowseCategories";
import { Testimonials } from "@/components/home/Testimonials";
import { ProductGrid } from "@/components/home/ProductGrid";
import { fetchProducts } from "@/lib/wc";

async function HomeCatalog() {
  const products = await fetchProducts();
  return (
    <>
      <ProductGrid products={products} />
      <Testimonials products={products} />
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
