import Link from "next/link";

export function HomeAboutSection() {
  return (
    <section
      id="about"
      className="scroll-mt-24 border-y border-neutral-200 bg-neutral-50 py-14 sm:py-20"
    >
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14 2xl:px-20">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-neutral-500">
            About Us
          </p>
          <h2 className="mt-2 font-display text-2xl font-semibold text-neutral-900 sm:text-3xl md:text-4xl">
            SmartWall for homes, schools & partners
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-neutral-600 sm:text-base">
            We combine curated wall paints, wallpapers, and finishes with
            educational commerce—so institutions and families get dependable
            products and clear guidance.
          </p>
          <div className="mt-8 flex justify-center">
            <Link
              href="/about"
              className="inline-flex rounded-sm border border-neutral-900 bg-neutral-900 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-neutral-800"
            >
              Read our story
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
