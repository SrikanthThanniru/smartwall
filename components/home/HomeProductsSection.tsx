import { CollectionShowcase } from "@/components/home/CollectionShowcase";
import { ImpressGrid } from "@/components/home/ImpressGrid";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";

export function HomeProductsSection() {
  return (
    <section id="products" className="scroll-mt-24">
      <CollectionShowcase />
      <ImpressGrid />
      <FeaturedProducts />
    </section>
  );
}
