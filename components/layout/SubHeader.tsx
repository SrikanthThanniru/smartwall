"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { mainNav } from "@/lib/data/main-nav";

function navItemActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  if (href === "/products") {
    return pathname === "/products" || pathname.startsWith("/products/");
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SubHeader() {
  const pathname = usePathname();

  return (
    <div className="border-t border-neutral-200 bg-neutral-50">
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14 2xl:px-20">
        <nav
          className="flex flex-wrap items-center justify-center gap-x-1 gap-y-1 py-2.5 sm:gap-x-4 lg:gap-x-6"
          aria-label="Main navigation"
        >
          {mainNav.map((item) => {
            const active = navItemActive(pathname, item.href);
            return (
              <Link
                key={item.href + item.label}
                href={item.href}
                className={`whitespace-nowrap rounded-sm px-2.5 py-1.5 text-sm font-medium transition sm:px-3 ${
                  active
                    ? "bg-neutral-900 text-white"
                    : "text-neutral-700 hover:bg-neutral-200/80 hover:text-neutral-900"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
