import { impressCategories } from "@/lib/data/impress-categories";
import { ImpressCategoryCard } from "@/components/home/ImpressCategoryCard";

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

        <ul className="mx-auto mt-10 grid max-w-5xl grid-cols-2 items-stretch gap-4 sm:grid-cols-3 sm:gap-5 lg:max-w-6xl lg:grid-cols-6 lg:gap-6">
          {impressCategories.map((c) => (
            <ImpressCategoryCard
              key={c.title + c.href}
              title={c.title}
              href={c.href}
              image={c.image}
            />
          ))}
        </ul>
      </div>
    </section>
  );
}
