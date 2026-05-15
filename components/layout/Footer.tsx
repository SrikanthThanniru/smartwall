import Link from "next/link";
import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-neutral-200 bg-neutral-50">
      <div className="w-full px-4 py-12 sm:px-6 lg:px-10 lg:py-14 xl:px-14 2xl:px-20">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-10 lg:grid-cols-12 lg:gap-x-6 lg:gap-y-0 xl:gap-x-10">
          <div className="sm:col-span-2 lg:col-span-3">
            <p className="font-display text-xl font-semibold text-neutral-900">
              {site.name}
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-neutral-600 lg:max-w-none">
              {site.tagline}. Curated wall finishes for homes, schools, and
              partner programmes.
            </p>
            <p className="mt-4 text-sm text-neutral-800">
              <span className="font-medium">WhatsApp / Call:</span>{" "}
              <a
                className="underline decoration-neutral-300 underline-offset-2 hover:text-neutral-950"
                href={`https://wa.me/${site.contact.whatsapp}`}
              >
                {site.contact.phone}
              </a>
            </p>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-neutral-900">
              Orders
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-neutral-600">
              <li>
                <Link className="hover:text-neutral-900" href="/contact">
                  Track order
                </Link>
              </li>
              <li>
                <Link className="hover:text-neutral-900" href="/contact">
                  Schedule delivery
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-neutral-900">
              Contact
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-neutral-600">
              <li>
                <a
                  className="break-all hover:text-neutral-900"
                  href={`mailto:${site.contact.email}`}
                >
                  {site.contact.email}
                </a>
              </li>
              <li className="leading-snug">{site.contact.address}</li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-neutral-900">
              Help
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-neutral-600">
              <li>
                <Link className="hover:text-neutral-900" href="/contact">
                  Customer service
                </Link>
              </li>
              <li>
                <Link className="hover:text-neutral-900" href="/account">
                  Account
                </Link>
              </li>
              <li>
                <Link className="hover:text-neutral-900" href="/contact">
                  Returns & exchanges
                </Link>
              </li>
              <li>
                <Link className="hover:text-neutral-900" href="/contact">
                  Shipping & delivery
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-neutral-900">
              Company
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-neutral-600">
              <li>
                <Link className="hover:text-neutral-900" href="/about">
                  About us
                </Link>
              </li>
              <li>
                <Link className="hover:text-neutral-900" href="/partners">
                  Partners & vendors
                </Link>
              </li>
              <li>
                <Link className="hover:text-neutral-900" href="/gallery">
                  Gallery
                </Link>
              </li>
              <li>
                <Link className="hover:text-neutral-900" href="/products">
                  Shop all
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-1">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-neutral-900">
              Follow
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-neutral-600">
              <li>
                <a
                  className="hover:text-neutral-900"
                  href={site.social.instagram}
                  target="_blank"
                  rel="noreferrer"
                >
                  Instagram
                </a>
              </li>
              <li>
                <a
                  className="hover:text-neutral-900"
                  href={site.social.linkedin}
                  target="_blank"
                  rel="noreferrer"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  className="hover:text-neutral-900"
                  href={site.social.youtube}
                  target="_blank"
                  rel="noreferrer"
                >
                  YouTube
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-neutral-200 pt-8 text-xs text-neutral-500">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <p className="shrink-0">
              © {new Date().getFullYear()} {site.name}. All rights reserved.
            </p>
            <div className="flex flex-wrap gap-x-6 gap-y-2 sm:justify-end">
              <span className="cursor-default hover:text-neutral-800">
                Terms of use
              </span>
              <span className="cursor-default hover:text-neutral-800">
                Privacy
              </span>
              <Link href="/contact" className="hover:text-neutral-800">
                Site help
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
