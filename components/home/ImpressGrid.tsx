import Image from "next/image";
import Link from "next/link";
import { impressCategories } from "@/lib/data/impress-categories";

export function ImpressGrid() {
  return (
    <section className="bg-neutral-50 py-14 sm:py-20">
      <div className="w-full px-4 text-center sm:px-6 lg:px-10 xl:px-14 2xl:px-20">
        <h2 className="font-display text-2xl font-semibold text-neutral-900 sm:text-3xl md:text-4xl">
          Get ready to impress
        </h2>
        <p className="mx-auto mt-3 max-w-3xl text-sm text-neutral-600 sm:text-base">
          Browse our curated collections across premium categories, each
          carefully selected to transform your walls and learning spaces.
        </p>

        <ul className="mx-auto mt-10 flex max-w-6xl flex-wrap justify-center gap-4 sm:gap-5 lg:gap-6">
          {impressCategories.map((c) => (
            <li
              key={c.title + c.href}
              className="w-[calc(50%-0.5rem)] max-w-[11.5rem] sm:w-36 md:w-40"
            >
              <Link
                href={c.href}
                className="group flex h-full flex-col items-center rounded-lg bg-white p-3 shadow-sm ring-1 ring-neutral-200/80 transition hover:-translate-y-0.5 hover:shadow-md sm:p-4"
              >
                <div className="img-hover-wrap relative h-24 w-24 shrink-0 rounded-full border border-neutral-100 sm:h-28 sm:w-28">
                  <Image
                    src={c.image}
                    alt=""
                    fill
                    className="img-hover object-cover"
                    sizes="112px"
                  />
                </div>
                <h3 className="mt-3 text-center text-xs font-semibold text-neutral-900 sm:text-sm">
                  {c.title}
                </h3>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
