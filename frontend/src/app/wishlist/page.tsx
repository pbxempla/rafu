import { Suspense } from "react";
import { WishlistView } from "@/components/wishlist/WishlistView";
import { fetchProducts } from "@/lib/wc";

async function WishlistLoader() {
  const products = await fetchProducts();
  return <WishlistView products={products} />;
}

export default function WishlistPage() {
  return (
    <Suspense fallback={<main className="site-container py-20 text-center text-sm text-neutral-400">Loading wishlist...</main>}>
      <WishlistLoader />
    </Suspense>
  );
}
