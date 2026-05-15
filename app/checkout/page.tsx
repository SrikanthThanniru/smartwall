"use client";

import Link from "next/link";
import { useCart } from "@/context/cart-context";

function formatInr(n: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(n);
}

export default function CheckoutPage() {
  const { lines, hydrated, subtotal, clear } = useCart();

  if (!hydrated) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center text-stone-600">
        Loading…
      </div>
    );
  }

  if (lines.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center">
        <h1 className="font-display text-2xl font-semibold text-stone-900">
          Nothing to checkout
        </h1>
        <Link
          href="/products"
          className="mt-6 inline-flex rounded-full bg-teal-800 px-6 py-3 text-sm font-semibold text-white"
        >
          Browse products
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <h1 className="font-display text-3xl font-semibold text-stone-900">
        Checkout
      </h1>
      <p className="mt-2 text-sm text-stone-600">
        Frontend-only flow. Connect Razorpay, Stripe, or your PSP, plus
        delivery partner webhooks for tracking numbers and SLA alerts.
      </p>

      <div className="mt-8 grid gap-8 lg:grid-cols-5">
        <form
          className="space-y-4 lg:col-span-3"
          onSubmit={(e) => {
            e.preventDefault();
            clear();
            alert("Demo: order placed. Wire this to your order API.");
          }}
        >
          <h2 className="font-display text-lg font-semibold text-stone-900">
            Shipping
          </h2>
          <div className="grid gap-3 sm:grid-cols-2">
            <input
              required
              placeholder="Full name"
              className="rounded-xl border border-stone-200 px-3 py-2 text-sm outline-none focus:border-teal-800/40 focus:ring-4 focus:ring-teal-800/10 sm:col-span-2"
            />
            <input
              required
              placeholder="Phone (OTP verified in production)"
              className="rounded-xl border border-stone-200 px-3 py-2 text-sm outline-none focus:border-teal-800/40 focus:ring-4 focus:ring-teal-800/10 sm:col-span-2"
            />
            <input
              required
              placeholder="Address line 1"
              className="rounded-xl border border-stone-200 px-3 py-2 text-sm outline-none focus:border-teal-800/40 focus:ring-4 focus:ring-teal-800/10 sm:col-span-2"
            />
            <input placeholder="City" className="rounded-xl border border-stone-200 px-3 py-2 text-sm" />
            <input placeholder="PIN code" className="rounded-xl border border-stone-200 px-3 py-2 text-sm" />
          </div>

          <h2 className="pt-4 font-display text-lg font-semibold text-stone-900">
            Payment
          </h2>
          <p className="text-sm text-stone-600">
            Card/UPI/netbanking widgets mount here. For now this is a guided
            mock to validate layout on mobile and desktop.
          </p>
          <label className="flex items-center gap-2 text-sm text-stone-700">
            <input type="radio" name="pay" defaultChecked /> UPI (demo)
          </label>
          <label className="flex items-center gap-2 text-sm text-stone-700">
            <input type="radio" name="pay" /> Card on file (demo)
          </label>

          <button
            type="submit"
            className="mt-4 w-full rounded-full bg-teal-800 py-3 text-sm font-semibold text-white hover:bg-teal-900"
          >
            Pay {formatInr(subtotal)}
          </button>
        </form>

        <aside className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm lg:col-span-2">
          <h2 className="font-display text-lg font-semibold text-stone-900">
            Order summary
          </h2>
          <ul className="mt-4 space-y-3 text-sm text-stone-700">
            {lines.map((l) => (
              <li key={l.product.id} className="flex justify-between gap-2">
                <span className="line-clamp-2">
                  {l.product.name}{" "}
                  <span className="text-stone-500">×{l.quantity}</span>
                </span>
                <span className="shrink-0 font-medium text-stone-900">
                  {formatInr(l.product.price * l.quantity)}
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-4 border-t border-stone-200 pt-4 text-sm">
            <div className="flex justify-between font-semibold text-stone-900">
              <span>Subtotal</span>
              <span>{formatInr(subtotal)}</span>
            </div>
            <p className="mt-3 text-xs text-stone-500">
              Delivery partner integration can show live rates, ETAs, and
              tracking links post-payment.
            </p>
          </div>
          <Link
            href="/cart"
            className="mt-6 inline-block text-sm font-semibold text-teal-800 hover:text-teal-900"
          >
            ← Back to cart
          </Link>
        </aside>
      </div>
    </div>
  );
}
