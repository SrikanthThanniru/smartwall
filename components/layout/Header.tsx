"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site } from "@/lib/site";
import { mainNav } from "@/lib/data/main-nav";
import { useCart } from "@/context/cart-context";
import { SearchBar } from "@/components/layout/SearchBar";
import { SubHeader } from "@/components/layout/SubHeader";

function MenuIcon({ open }: { open: boolean }) {
  return (
    <span className="relative block h-3.5 w-5">
      <span
        className={`absolute left-0 top-0 block h-0.5 w-full bg-neutral-900 transition ${
          open ? "translate-y-1.5 rotate-45" : ""
        }`}
      />
      <span
        className={`absolute left-0 top-1.5 block h-0.5 w-full bg-neutral-900 transition ${
          open ? "opacity-0" : ""
        }`}
      />
      <span
        className={`absolute left-0 top-3 block h-0.5 w-full bg-neutral-900 transition ${
          open ? "-translate-y-1.5 -rotate-45" : ""
        }`}
      />
    </span>
  );
}

export function Header() {
  const pathname = usePathname();
  const { itemCount, hydrated } = useCart();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-50 border-b border-sw-sky/50 bg-white shadow-sm">
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14 2xl:px-20">
        <div className="flex h-16 items-center gap-3 sm:h-[4.25rem] sm:gap-4">
          <Link href="/" className="flex shrink-0 items-center py-1">
            <Image
              src="/logo/smart-wall.png"
              alt={site.name}
              width={220}
              height={88}
              priority
              className="h-12 w-auto sm:h-14 md:h-[3.75rem]"
            />
          </Link>

          <div className="hidden min-w-0 flex-1 justify-center px-4 md:flex">
            <SearchBar />
          </div>

          <div className="ml-auto flex items-center gap-1 sm:gap-2">
            <Link
              href="/account"
              className="hidden rounded-md px-3 py-2 text-sm font-medium text-neutral-700 hover:bg-neutral-100 sm:inline-block"
            >
              Account
            </Link>
            <Link
              href="/cart"
              className="relative inline-flex items-center gap-2 rounded-md border border-sw-indigo bg-sw-indigo px-3 py-2 text-sm font-semibold text-white transition hover:border-sw-indigo-dark hover:bg-sw-indigo-dark"
            >
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden
              >
                <path d="M6 6h15l-1.5 9h-12z" />
                <circle cx="9" cy="20" r="1" />
                <circle cx="18" cy="20" r="1" />
                <path d="M6 6 5 3H2" />
              </svg>
              <span className="hidden sm:inline">Cart</span>
              {hydrated && itemCount > 0 ? (
                <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-sw-pink px-1 text-[10px] font-bold text-white">
                  {itemCount > 99 ? "99+" : itemCount}
                </span>
              ) : null}
            </Link>

            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-neutral-200 md:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              <MenuIcon open={open} />
            </button>
          </div>
        </div>
      </div>

      <div className="hidden md:block">
        <SubHeader />
      </div>

      {open ? (
        <div className="border-t border-neutral-200 bg-white px-4 py-4 md:hidden">
          <SearchBar className="mb-4" />
          <nav className="flex flex-col gap-0.5 text-base font-medium text-neutral-900">
            {mainNav.map((item) => (
              <Link
                key={item.href + item.label}
                href={item.href}
                className="rounded-md px-3 py-2.5 hover:bg-neutral-50"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/account"
              className="rounded-md px-3 py-2.5 hover:bg-neutral-50"
            >
              Account
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
