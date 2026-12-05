import { BannerSlider } from "@/components/home/BannerSlider";
import { BrowseCategories } from "@/components/home/BrowseCategories";
import { ProductGrid } from "@/components/home/ProductGrid";

export default function Home() {
  return (
    <main>
      <BannerSlider />
      <BrowseCategories />
      <ProductGrid />
    </main>
  );
}
