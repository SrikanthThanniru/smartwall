const brands = [
  "EduFoundation",
  "GreenCampus",
  "DesignLit Press",
  "Metro Schools",
  "ArchStudio",
  "STEM Hubs",
  "National Labs",
  "Urban Districts",
  "OEM Partners",
  "Healthcare Trust",
  "Film Studios",
  "Tech Campuses",
];

export function TrustRow() {
  const loop = [...brands, ...brands];
  return (
    <section className="overflow-x-clip border-y border-neutral-200 bg-white py-12 sm:py-14">
      <div className="w-full px-4 text-center sm:px-6 lg:px-10 xl:px-14 2xl:px-20">
        <h2 className="font-display text-xl font-semibold text-neutral-900 sm:text-2xl md:text-3xl">
          Trusted by leading brands & institutions
        </h2>
        <p className="mx-auto mt-3 max-w-3xl text-sm text-neutral-600 sm:text-base">
          From Fortune 500-style campuses to healthcare and creative studios—
          teams choose SmartWall for dependable finishes and procurement-friendly
          bundles.
        </p>

        <div className="relative mt-10 overflow-hidden">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-white to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-white to-transparent" />
          <div className="flex w-max gap-12 sm:gap-16 animate-bob-marquee">
            {loop.map((b, i) => (
              <span
                key={`${b}-${i}`}
                className="shrink-0 font-display text-lg font-semibold tracking-tight text-neutral-300 sm:text-xl"
              >
                {b}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
