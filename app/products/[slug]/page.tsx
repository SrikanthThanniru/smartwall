import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProductBySlug, products } from "@/lib/data/products";
import { categoryLabel } from "@/lib/data/categories";
import { site } from "@/lib/site";
import { AddToCartButton } from "@/components/products/AddToCartButton";

function formatInr(n: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(n);
}

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Product" };
  return {
    title: product.name,
    description: product.shortDescription,
    openGraph: {
      images: [{ url: product.image, width: 1200, height: 630, alt: product.name }],
    },
  };
}

export default async function ProductDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  return (
    <div className="w-full px-4 py-10 sm:px-6 lg:px-10 lg:py-14 xl:px-14 2xl:px-20">
      <nav className="text-sm text-stone-500">
        <Link className="hover:text-neutral-900" href="/products">
          Products
        </Link>
        <span className="mx-2">/</span>
        <span className="text-stone-800">{product.name}</span>
      </nav>

      <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-14">
        <div className="img-hover-wrap group relative aspect-[3/4] bg-neutral-100">
          <Image
            src={product.image}
            alt={product.name}
            fill
            priority
            className="img-hover object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>

        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-neutral-400">
            {categoryLabel(product.category)}
          </p>
          <h1 className="mt-2 font-display text-3xl font-semibold leading-tight text-neutral-900 sm:text-4xl">
            {product.name}
          </h1>
          <p className="mt-2 text-sm text-neutral-500">by {site.name}</p>
          <p className="mt-4 text-sm leading-relaxed text-neutral-600 sm:text-base">
            {product.shortDescription}
          </p>
          <div className="mt-6 flex flex-wrap items-baseline gap-3">
            <span className="text-2xl font-semibold text-neutral-900">
              {formatInr(product.price)}
            </span>
            {product.compareAtPrice ? (
              <span className="text-base font-normal text-neutral-400 line-through">
                {formatInr(product.compareAtPrice)}
              </span>
            ) : null}
          </div>

          <div className="mt-8 space-y-3">
            <AddToCartButton product={product} />
            <Link
              href="/cart"
              className="block w-full rounded-sm border border-neutral-300 bg-white px-6 py-3 text-center text-sm font-semibold text-neutral-900 transition hover:border-neutral-900"
            >
              View cart
            </Link>
          </div>

          <div className="mt-10 rounded-2xl border border-stone-200 bg-white p-5 text-sm text-stone-600">
            <h2 className="font-display text-lg font-semibold text-neutral-900">
              Details
            </h2>
            <p className="mt-3 leading-relaxed">{product.description}</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {product.tags.map((t) => (
                <li
                  key={t}
                  className="rounded-full bg-stone-100 px-3 py-1 text-xs font-medium text-stone-700"
                >
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
