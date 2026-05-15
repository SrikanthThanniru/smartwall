"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/cart-context";

function formatInr(n: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(n);
}

export default function CartPage() {
  const { lines, hydrated, updateQuantity, remove, subtotal, clear } = useCart();

  if (!hydrated) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center text-stone-600">
        Loading cart…
      </div>
    );
  }

  if (lines.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center">
        <h1 className="font-display text-3xl font-semibold text-stone-900">
          Your cart is empty
        </h1>
        <p className="mt-3 text-sm text-stone-600">
          Browse paints, wallpapers, and bundles to get started.
        </p>
        <Link
          href="/products"
          className="mt-8 inline-flex rounded-full bg-teal-800 px-6 py-3 text-sm font-semibold text-white hover:bg-teal-900"
        >
          Continue shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <h1 className="font-display text-3xl font-semibold text-stone-900">
          Cart
        </h1>
        <button
          type="button"
          onClick={() => clear()}
          className="text-sm font-semibold text-stone-500 hover:text-red-700"
        >
          Clear cart
        </button>
      </div>

      <ul className="mt-8 divide-y divide-stone-200 rounded-2xl border border-stone-200 bg-white shadow-sm">
        {lines.map((line) => (
          <li
            key={line.product.id}
            className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center"
          >
            <div className="relative h-24 w-full overflow-hidden rounded-xl bg-stone-100 sm:h-20 sm:w-28">
              <Image
                src={line.product.image}
                alt={line.product.name}
                fill
                className="object-cover"
                sizes="120px"
              />
            </div>
            <div className="min-w-0 flex-1">
              <Link
                href={`/products/${line.product.slug}`}
                className="font-semibold text-stone-900 hover:text-teal-900"
              >
                {line.product.name}
              </Link>
              <p className="text-sm text-stone-600">
                {formatInr(line.product.price)} each
              </p>
            </div>
            <div className="flex items-center gap-3 sm:justify-end">
              <label className="text-xs font-medium uppercase text-stone-500">
                Qty
                <input
                  type="number"
                  min={1}
                  value={line.quantity}
                  onChange={(e) =>
                    updateQuantity(
                      line.product.id,
                      Number.parseInt(e.target.value, 10) || 1,
                    )
                  }
                  className="ml-2 w-16 rounded-lg border border-stone-200 px-2 py-1 text-sm"
                />
              </label>
              <button
                type="button"
                onClick={() => remove(line.product.id)}
                className="text-sm font-semibold text-stone-500 hover:text-red-700"
              >
                Remove
              </button>
            </div>
            <div className="text-right text-sm font-semibold text-stone-900 sm:w-28">
              {formatInr(line.product.price * line.quantity)}
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-stone-200 bg-stone-50 p-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm text-stone-600">Subtotal</p>
          <p className="font-display text-2xl font-semibold text-stone-900">
            {formatInr(subtotal)}
          </p>
          <p className="mt-1 text-xs text-stone-500">
            Taxes, shipping, and payment captured at checkout once your gateway
            is connected.
          </p>
        </div>
        <Link
          href="/checkout"
          className="inline-flex justify-center rounded-full bg-teal-800 px-8 py-3 text-sm font-semibold text-white hover:bg-teal-900"
        >
          Checkout
        </Link>
      </div>
    </div>
  );
}
