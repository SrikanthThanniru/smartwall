"use client";

import { useMemo, useState } from "react";
import type { CategoryId, Product } from "@/lib/types";
import { categories } from "@/lib/data/categories";
import { ProductCard } from "@/components/products/ProductCard";

type Props = {
  products: Product[];
  initialCategory: CategoryId | "all";
  initialQuery?: string;
};

export function ProductCatalog({
  products,
  initialCategory,
  initialQuery = "",
}: Props) {
  const [category, setCategory] = useState<CategoryId | "all">(initialCategory);
  const [query, setQuery] = useState(initialQuery);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      if (category !== "all" && p.category !== category) return false;
      if (!q) return true;
      const hay = `${p.name} ${p.shortDescription} ${p.tags.join(" ")}`.toLowerCase();
      return hay.includes(q);
    });
  }, [products, category, query]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-xl">
          <h1 className="font-display text-3xl font-semibold text-neutral-900 sm:text-4xl">
            Products
          </h1>
          <p className="mt-2 text-sm text-neutral-600 sm:text-base">
            Browse the full catalogue below—search, filter by category, and open
            any product for details and add to cart.
          </p>
        </div>
        <label className="block w-full max-w-md lg:shrink-0">
          <span className="sr-only">Search products</span>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search paints, wallpapers, kits…"
            className="w-full rounded-full border border-stone-200 bg-white px-4 py-2.5 text-sm shadow-sm outline-none ring-teal-800/0 transition focus:border-teal-800/40 focus:ring-4"
          />
        </label>
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setCategory("all")}
          className={`rounded-full px-4 py-2 text-sm font-medium transition ${
            category === "all"
              ? "bg-sw-indigo text-white"
              : "bg-sw-sky-light text-sw-indigo/80 hover:bg-sw-sky/40"
          }`}
        >
          All
        </button>
        {categories.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => setCategory(c.id)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition ${
              category === c.id
                ? "bg-sw-indigo text-white"
                : "bg-sw-sky-light text-sw-indigo/80 hover:bg-sw-sky/40"
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      <p className="text-sm text-stone-600">
        Showing{" "}
        <span className="font-semibold text-stone-900">{filtered.length}</span>{" "}
        of {products.length} items
      </p>

      {filtered.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-stone-300 bg-stone-50 px-6 py-12 text-center text-stone-600">
          No products match your filters. Try another category or clear search.
        </p>
      ) : (
        <div className="grid items-start gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
