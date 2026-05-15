import Image from "next/image";
import Link from "next/link";
import { collectionShowcase } from "@/lib/data/collection-showcase";

export function CollectionShowcase() {
  return (
    <section className="border-y border-neutral-200 bg-white">
      <div className="w-full divide-y divide-neutral-200">
        {collectionShowcase.map((block) => (
          <div
            key={block.title}
            className="grid gap-0 lg:grid-cols-2 lg:items-stretch"
          >
            <div
              className={`flex flex-col items-center justify-center px-4 py-12 text-center sm:px-8 lg:px-16 lg:py-16 xl:px-24 2xl:px-28 ${
                block.imageRight ? "lg:order-2" : ""
              }`}
            >
              <h2 className="font-display text-2xl font-semibold tracking-tight text-neutral-900 sm:text-3xl md:text-4xl">
                {block.title}
              </h2>
              <p className="mt-4 max-w-lg text-sm leading-relaxed text-neutral-600 sm:text-base">
                {block.description}
              </p>
              <Link
                href={block.href}
                className="mt-6 inline-flex w-fit items-center text-sm font-semibold text-neutral-900 underline decoration-neutral-400 underline-offset-4 transition hover:decoration-neutral-900"
              >
                View collection
              </Link>
            </div>
            <Link
              href={block.href}
              className={`group img-hover-wrap relative block min-h-[260px] w-full bg-neutral-100 sm:min-h-[300px] lg:min-h-full ${
                block.imageRight ? "lg:order-1" : ""
              }`}
            >
              <Image
                src={block.image}
                alt=""
                fill
                className="img-hover object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
