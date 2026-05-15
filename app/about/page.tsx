import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About us",
  description:
    "Learn about SmartWall—educational commerce for wall finishes, institutional partnerships, and scalable vendor placements.",
};

export default function AboutPage() {
  return (
    <div className="w-full px-4 py-12 sm:px-6 lg:px-10 lg:py-16 xl:px-14 2xl:px-20">
      <div className="mx-auto max-w-3xl">
      <h1 className="font-display text-3xl font-semibold text-stone-900 sm:text-4xl">
        About SmartWall
      </h1>
      <p className="mt-4 text-lg text-stone-600">
        We combine the polished shopping experience of leading décor
        marketplaces with the procurement realities of schools, studios, and
        ecosystem partners.
      </p>
      <div className="mt-10 space-y-6 text-sm leading-relaxed text-stone-700 sm:text-base">
        <p>
          SmartWall curates low-odor paints, durable wallpapers, primers, and
          application tools—with bundles aligned to educational outcomes. Our
          roadmap includes deeper integrations for OEM partners, publishers,
          and institutions.
        </p>
        <p>
          This storefront is frontend-first: cart state lives in the browser
          until your admin panel and APIs are ready. Payment gateways, OTP
          auth, and delivery webhooks will connect to your backend services.
        </p>
      </div>
      <Link
        href="/contact"
        className="mt-10 inline-flex rounded-full bg-teal-800 px-6 py-3 text-sm font-semibold text-white hover:bg-teal-900"
      >
        Talk to us
      </Link>
      </div>
    </div>
  );
}
