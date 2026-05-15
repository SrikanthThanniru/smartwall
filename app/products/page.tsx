import type { Metadata } from "next";
import type { CategoryId } from "@/lib/types";
import { products } from "@/lib/data/products";
import { ProductCatalog } from "@/components/products/ProductCatalog";

const categoryIds: CategoryId[] = [
  "wall-paints",
  "wallpapers",
  "primers-finishes",
  "tools-accessories",
  "educational-bundles",
];

function parseCategory(raw?: string): CategoryId | "all" {
  if (!raw) return "all";
  return categoryIds.includes(raw as CategoryId) ? (raw as CategoryId) : "all";
}

export const metadata: Metadata = {
  title: "Products",
  description:
    "Browse SmartWall wall paints, wallpapers, primers, tools, and educational bundles.",
};

type PageProps = {
  searchParams: Promise<{ category?: string; q?: string }>;
};

export default async function ProductsPage({ searchParams }: PageProps) {
  const sp = await searchParams;
  const initialCategory = parseCategory(sp.category);
  const initialQuery = typeof sp.q === "string" ? sp.q : "";

  return (
    <div className="w-full bg-[#faf9f7] px-4 py-10 sm:px-6 lg:px-10 lg:py-14 xl:px-14 2xl:px-20">
      <ProductCatalog
        products={products}
        initialCategory={initialCategory}
        initialQuery={initialQuery}
      />
    </div>
  );
}
