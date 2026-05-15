import Link from "next/link";
import { categories } from "@/lib/data/categories";

export function CategoryStrip() {
  return (
    <section className="border-b border-stone-200 bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-2xl font-semibold text-stone-900 sm:text-3xl">
              Shop by category
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-stone-600 sm:text-base">
              Inspired by premium décor marketplaces—organized for paints,
              wallpapers, primers, tools, and institution-ready bundles.
            </p>
          </div>
          <Link
            href="/products"
            className="text-sm font-semibold text-teal-800 hover:text-teal-900"
          >
            See full catalogue →
          </Link>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {categories.map((c) => (
            <Link
              key={c.id}
              href={`/products?category=${c.id}`}
              className="group rounded-2xl border border-stone-200 bg-stone-50/80 p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-teal-800/30 hover:bg-white hover:shadow-md"
            >
              <span className="text-2xl" aria-hidden>
                {c.icon}
              </span>
              <h3 className="mt-3 font-display text-lg font-semibold text-stone-900 group-hover:text-teal-900">
                {c.label}
              </h3>
              <p className="mt-2 text-sm leading-snug text-stone-600">
                {c.description}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
