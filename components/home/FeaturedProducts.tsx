import Link from "next/link";
import { featuredWallpaperProducts } from "@/lib/data/featured-wallpapers";
import { ProductCard } from "@/components/products/ProductCard";

export function FeaturedProducts() {
  const featured = featuredWallpaperProducts.slice(0, 6);
  return (
    <section className="bg-white py-14 sm:py-20">
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14 2xl:px-20">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <h2 className="font-display text-2xl font-semibold text-neutral-900 sm:text-3xl">
            Featured for your next project
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-neutral-600 sm:text-base">
            Curated picks across paints, wallpapers, and bundles—hand-picked
            rails similar to premium décor storefronts.
          </p>
          <Link
            href="/products"
            className="mt-4 text-sm font-semibold text-neutral-900 underline decoration-neutral-300 underline-offset-4 hover:decoration-neutral-900"
          >
            View All
          </Link>
        </div>
        <div className="mt-10 grid items-start gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {featured.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
