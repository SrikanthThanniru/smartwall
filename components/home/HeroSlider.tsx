"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { HeroSlide } from "@/lib/types";

export function HeroSlider({ slides }: { slides: HeroSlide[] }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const t = setInterval(
      () => setIndex((i) => (i + 1) % slides.length),
      7000,
    );
    return () => clearInterval(t);
  }, [slides.length]);

  const slide = slides[index]!;

  return (
    <section
      id="home"
      className="relative mb-8 overflow-hidden bg-neutral-900 sm:mb-10 lg:mb-12"
    >
      <div className="img-hover-wrap absolute inset-0">
        <Image
          src={slide.image}
          alt=""
          fill
          priority
          className="img-hover object-cover"
          sizes="100vw"
        />
        {/* Readability: dark wash from left + depth from bottom */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/45 to-black/10"
          aria-hidden
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/15"
          aria-hidden
        />
      </div>

      <div className="relative z-10 flex min-h-[420px] w-full flex-col justify-end px-4 pb-20 pt-28 text-left sm:min-h-[480px] sm:px-8 sm:pb-24 sm:pt-32 lg:min-h-[min(92vh,820px)] lg:justify-center lg:py-24 lg:pl-10 lg:pr-10 xl:pl-16 xl:pr-16 2xl:pl-20 2xl:pr-20">
        <div className="max-w-xl sm:max-w-lg lg:max-w-xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-amber-100/95">
            SmartWall — beginning of beautiful walls
          </p>
          <h1
            className="mt-3 font-display text-3xl font-semibold leading-[1.1] text-white sm:text-4xl md:text-5xl lg:text-[3.25rem] xl:text-6xl"
            style={{ textShadow: "0 2px 28px rgba(0,0,0,0.5)" }}
          >
            {slide.title}
          </h1>
          <p
            className="mt-4 text-sm leading-relaxed text-white/95 sm:text-base md:text-lg"
            style={{ textShadow: "0 1px 12px rgba(0,0,0,0.45)" }}
          >
            {slide.subtitle}
          </p>

          {slide.highlights && slide.highlights.length > 0 ? (
            <ul className="mt-6 flex flex-wrap gap-2" aria-label="Highlights">
              {slide.highlights.map((line) => (
                <li
                  key={line}
                  className="rounded-full border border-white/25 bg-white/10 px-3 py-1.5 text-[11px] font-medium uppercase tracking-wide text-white/95 backdrop-blur-sm sm:text-xs"
                >
                  {line}
                </li>
              ))}
            </ul>
          ) : null}

          <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <Link
              href={slide.href}
              className="inline-flex min-h-[44px] min-w-[160px] items-center justify-center rounded-sm bg-white px-7 py-3 text-sm font-semibold text-neutral-900 shadow-lg transition hover:bg-neutral-100"
            >
              {slide.cta}
            </Link>
            <Link
              href="/gallery"
              className="inline-flex min-h-[44px] min-w-[160px] items-center justify-center rounded-sm border-2 border-sw-pink bg-sw-pink/20 px-7 py-3 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-sw-pink/35"
            >
              Get inspired
            </Link>
          </div>
        </div>
      </div>

      <div className="absolute bottom-5 left-0 right-0 z-10 flex justify-center gap-2 sm:bottom-8">
        {slides.map((s, i) => (
          <button
            key={s.id}
            type="button"
            aria-label={`Slide ${i + 1}`}
            onClick={() => setIndex(i)}
            className={`h-2 rounded-full transition-all ${
              i === index ? "w-8 bg-white" : "w-2 bg-white/45 hover:bg-white/80"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
