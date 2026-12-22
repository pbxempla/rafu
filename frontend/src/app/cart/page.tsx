import { Suspense } from "react";
import { CartView } from "@/components/cart/CartView";
import { fetchProducts } from "@/lib/wc";

async function CartWithSuggestions() {
  const products = await fetchProducts({ per_page: 24 });
  return <CartView products={products} />;
}

export default function CartPage() {
  // The bag itself shows immediately; the "You may also like" row streams in once the catalogue loads.
  return (
    <Suspense fallback={<CartView products={[]} />}>
      <CartWithSuggestions />
    </Suspense>
  );
}
