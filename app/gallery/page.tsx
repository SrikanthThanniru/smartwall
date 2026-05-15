import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { galleryShots } from "@/lib/data/gallery";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Visual inspiration for SmartWall finishes—classrooms, corridors, and creative studios.",
};

export default function GalleryPage() {
  return (
    <div className="w-full px-4 py-12 sm:px-6 lg:px-10 lg:py-16 xl:px-14 2xl:px-20">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-3xl font-semibold text-stone-900 sm:text-4xl">
            Gallery
          </h1>
          <p className="mt-4 max-w-2xl text-sm text-stone-600 sm:text-base">
            Placeholder imagery for layout and responsive grids—swap with your
            brand photography and case studies. Tap a card to jump to a related
            product category.
          </p>
        </div>
        <Link
          href="/products"
          className="shrink-0 text-sm font-semibold text-teal-800 hover:text-teal-900"
        >
          Shop products →
        </Link>
      </div>
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {galleryShots.map((s) => (
          <Link
            key={s.src}
            href={s.href ?? "/products"}
            className="group overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
          >
            <figure className="h-full">
              <div className="img-hover-wrap relative aspect-[4/3]">
                <Image
                  src={s.src}
                  alt={s.caption}
                  fill
                  className="img-hover object-cover"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              </div>
              <figcaption className="flex items-center justify-between gap-2 px-4 py-3 text-sm text-stone-600">
                <span>{s.caption}</span>
                <span className="shrink-0 text-xs font-semibold text-teal-800 opacity-0 transition group-hover:opacity-100">
                  Shop →
                </span>
              </figcaption>
            </figure>
          </Link>
        ))}
      </div>
    </div>
  );
}
