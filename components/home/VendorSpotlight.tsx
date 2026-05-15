import Image from "next/image";
import Link from "next/link";
import type { PartnerBanner } from "@/lib/types";

function variantLabel(v: PartnerBanner["variant"]) {
  if (v === "home") return "Homepage";
  if (v === "category") return "Category";
  return "Featured";
}

export function VendorSpotlight({ banners }: { banners: PartnerBanner[] }) {
  return (
    <section
      id="partners"
      className="scroll-mt-24 border-y border-neutral-200 bg-neutral-50 py-14 sm:py-20"
    >
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14 2xl:px-20">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-2xl font-semibold text-neutral-900 sm:text-3xl">
            Vendor & partner promotions
          </h2>
          <p className="mt-3 text-sm text-neutral-600 sm:text-base">
            Featured placements for publishers, OEMs, and institutions—homepage,
            category rails, and sponsored tiles when your admin is live.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {banners.map((b) => (
            <article
              key={b.id}
              className="group flex flex-col overflow-hidden rounded-sm border border-neutral-200 bg-white shadow-sm"
            >
              <div className="img-hover-wrap relative aspect-[16/10]">
                <Image
                  src={b.image}
                  alt=""
                  fill
                  className="img-hover object-cover"
                  sizes="(max-width: 1024px) 100vw, 33vw"
                />
                <span className="absolute left-3 top-3 rounded-sm bg-white/95 px-2 py-1 text-[10px] font-bold uppercase tracking-wide text-neutral-800 shadow-sm">
                  {variantLabel(b.variant)}
                </span>
              </div>
              <div className="flex flex-1 flex-col items-center p-5 text-center">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-neutral-500">
                  {b.sponsor}
                </p>
                <h3 className="mt-2 font-display text-lg font-semibold text-neutral-900">
                  {b.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-neutral-600">
                  {b.description}
                </p>
                <Link
                  href={b.href}
                  className="mt-4 inline-flex text-sm font-semibold text-neutral-900 underline decoration-neutral-300 underline-offset-4 hover:decoration-neutral-900"
                >
                  Learn more
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
