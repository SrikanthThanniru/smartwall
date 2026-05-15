import type { Metadata } from "next";
import Link from "next/link";
import { partnerBanners } from "@/lib/data/banners";

export const metadata: Metadata = {
  title: "Partners & vendors",
  description:
    "Educational vendors, publishers, institutions, and OEM partners on SmartWall.",
};

export default function PartnersPage() {
  return (
    <div className="w-full px-4 py-12 sm:px-6 lg:px-10 lg:py-16 xl:px-14 2xl:px-20">
      <h1 className="font-display text-3xl font-semibold text-stone-900 sm:text-4xl">
        Partner with SmartWall
      </h1>
      <p className="mt-4 max-w-3xl text-sm text-stone-600 sm:text-base">
        Advertisement rails mirror leading décor platforms: homepage heroes,
        category banners, featured vendor tiles, and rotational scheduling—all
        designed to be driven from your future admin service.
      </p>

      <ul className="mt-10 grid gap-4 sm:grid-cols-2">
        {[
          "Educational publishers & workbook partners",
          "Universities, school chains, and training studios",
          "OEM paint & wallpaper manufacturers",
          "Logistics & certified applicator networks",
        ].map((item) => (
          <li
            key={item}
            className="rounded-2xl border border-stone-200 bg-white px-5 py-4 text-sm font-medium text-stone-800 shadow-sm"
          >
            {item}
          </li>
        ))}
      </ul>

      <h2 className="mt-14 font-display text-2xl font-semibold text-stone-900">
        Active promotional slots (demo content)
      </h2>
      <p className="mt-2 text-sm text-stone-600">
        These mirror the homepage module and can be reused per category.
      </p>
      <ol className="mt-6 list-decimal space-y-3 pl-5 text-sm text-stone-700">
        {partnerBanners.map((b) => (
          <li key={b.id}>
            <span className="font-semibold text-stone-900">{b.sponsor}</span> —{" "}
            {b.title}
          </li>
        ))}
      </ol>

      <Link
        href="/contact"
        className="mt-10 inline-flex rounded-full bg-teal-800 px-6 py-3 text-sm font-semibold text-white hover:bg-teal-900"
      >
        Request a media kit
      </Link>
    </div>
  );
}
