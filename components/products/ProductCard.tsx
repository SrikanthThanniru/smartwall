import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/types";
import { categoryLabel } from "@/lib/data/categories";
import { site } from "@/lib/site";

function formatInr(n: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(n);
}

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group flex flex-col">
      <div className="img-hover-wrap relative aspect-[3/4] bg-neutral-100">
        <Link
          href={`/products/${product.slug}`}
          className="absolute inset-0 block"
        >
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="img-hover object-cover"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        </Link>
        {!product.inStock ? (
          <span className="absolute left-3 top-3 z-10 bg-white/95 px-2 py-1 text-[10px] font-medium uppercase tracking-wider text-neutral-700">
            Out of stock
          </span>
        ) : null}
        <button
          type="button"
          aria-label="Save to wishlist"
          className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-neutral-200/80 bg-white/90 text-neutral-500 opacity-0 shadow-sm transition hover:text-neutral-900 group-hover:opacity-100"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            className="h-5 w-5"
            aria-hidden
          >
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        </button>
      </div>

      <div className="pt-3">
        <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-neutral-400">
          {categoryLabel(product.category)}
        </p>
        <Link href={`/products/${product.slug}`} className="mt-1 block">
          <h3 className="font-display text-[1.05rem] font-semibold leading-snug text-neutral-900 transition group-hover:text-neutral-600 sm:text-lg">
            {product.name}
          </h3>
        </Link>
        <p className="mt-1 text-xs text-neutral-500">by {site.name}</p>
        <div className="mt-2 flex flex-wrap items-baseline gap-2">
          <span className="text-[15px] font-semibold text-neutral-900">
            {formatInr(product.price)}
          </span>
          {product.compareAtPrice ? (
            <span className="text-sm font-normal text-neutral-400 line-through">
              {formatInr(product.compareAtPrice)}
            </span>
          ) : null}
        </div>
      </div>
    </article>
  );
}
