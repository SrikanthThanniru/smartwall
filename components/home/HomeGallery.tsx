import Image from "next/image";
import Link from "next/link";
import { galleryShots } from "@/lib/data/gallery";

const preview = galleryShots.slice(0, 6);

export function HomeGallery() {
  return (
    <section
      id="gallery"
      className="scroll-mt-24 border-y border-neutral-200 bg-white py-14 sm:py-20"
    >
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14 2xl:px-20">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-neutral-500">
              Inspiration
            </p>
            <h2 className="mt-2 font-display text-2xl font-semibold text-neutral-900 sm:text-3xl">
              Gallery — see finishes in real spaces
            </h2>
            <p className="mt-3 text-sm text-neutral-600 sm:text-base">
              Browse room ideas before you choose colours and textures. Tap a
              look for a suggested category, or open the full gallery.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/gallery"
              className="inline-flex items-center justify-center rounded-sm bg-neutral-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-neutral-800"
            >
              View full gallery
            </Link>
            <Link
              href="/products"
              className="inline-flex items-center justify-center rounded-sm border border-neutral-300 bg-white px-5 py-2.5 text-sm font-semibold text-neutral-900 transition hover:border-neutral-900"
            >
              Shop all products
            </Link>
          </div>
        </div>

        <div className="mt-10 grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-12 lg:grid-rows-2">
          <Link
            href={preview[0]?.href ?? "/gallery"}
            className="group relative overflow-hidden rounded-sm border border-neutral-200 bg-neutral-100 shadow-sm sm:col-span-2 lg:col-span-7 lg:row-span-2"
          >
            <div className="relative aspect-[4/3] min-h-[220px] sm:min-h-[280px] lg:aspect-auto lg:min-h-[340px]">
              {preview[0] ? (
                <Image
                  src={preview[0].src}
                  alt={preview[0].caption}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-[1.03]"
                  sizes="(max-width: 1024px) 100vw, 58vw"
                />
              ) : null}
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-amber-200">
                  Featured look
                </p>
                <p className="mt-1 font-display text-lg font-semibold text-white sm:text-xl">
                  {preview[0]?.caption}
                </p>
                <p className="mt-2 text-sm text-white/90">Shop the look →</p>
              </div>
            </div>
          </Link>

          <div className="grid grid-cols-2 gap-3 sm:col-span-2 sm:gap-4 lg:col-span-5 lg:grid-cols-2 lg:grid-rows-2 lg:gap-4">
            {preview.slice(1, 5).map((shot) => (
              <Link
                key={shot.src}
                href={shot.href ?? "/gallery"}
                className="group relative overflow-hidden rounded-sm border border-neutral-200 bg-neutral-100 shadow-sm"
              >
                <div className="relative aspect-[4/3]">
                  <Image
                    src={shot.src}
                    alt={shot.caption}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-[1.05]"
                    sizes="(max-width: 1024px) 50vw, 22vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-95 transition group-hover:opacity-100" />
                  <p className="absolute bottom-0 left-0 right-0 p-3 text-xs font-medium leading-snug text-white sm:text-sm">
                    {shot.caption}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {preview[5] ? (
          <Link
            href={preview[5].href ?? "/gallery"}
            className="mt-3 group relative block overflow-hidden rounded-sm border border-neutral-200 bg-neutral-100 shadow-sm sm:mt-4 lg:hidden"
          >
            <div className="relative aspect-[21/9] min-h-[140px]">
              <Image
                src={preview[5].src}
                alt={preview[5].caption}
                fill
                className="object-cover transition duration-500 group-hover:scale-[1.02]"
                sizes="100vw"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/65 to-transparent" />
              <p className="absolute bottom-3 left-4 right-4 text-sm font-medium text-white">
                {preview[5].caption}
              </p>
            </div>
          </Link>
        ) : null}

        {preview[5] ? (
          <div className="mt-4 hidden lg:block">
            <Link
              href={preview[5].href ?? "/gallery"}
              className="group relative flex overflow-hidden rounded-sm border border-neutral-200 bg-neutral-100 shadow-sm"
            >
              <div className="relative h-36 w-full max-w-md shrink-0">
                <Image
                  src={preview[5].src}
                  alt={preview[5].caption}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-[1.03]"
                  sizes="400px"
                />
              </div>
              <div className="flex flex-1 flex-col justify-center px-6 py-4">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-neutral-500">
                  One more idea
                </p>
                <p className="mt-1 font-display text-lg font-semibold text-neutral-900">
                  {preview[5].caption}
                </p>
                <p className="mt-1 text-sm text-neutral-600">
                  See the complete gallery for more room references.
                </p>
              </div>
            </Link>
          </div>
        ) : null}
      </div>
    </section>
  );
}
