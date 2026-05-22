"use client";

import { useState } from "react";
import type { Product } from "@/lib/types";
import { useCart } from "@/context/cart-context";

export function AddToCartButton({ product }: { product: Product }) {
  const { add } = useCart();
  const [msg, setMsg] = useState<string | null>(null);

  if (!product.inStock) {
    return (
      <button
        type="button"
        disabled
        className="w-full cursor-not-allowed rounded-full bg-stone-200 px-6 py-3 text-sm font-semibold text-stone-500"
      >
        Out of stock
      </button>
    );
  }

  return (
    <div className="space-y-2">
      <button
        type="button"
        onClick={() => {
          add(product, 1);
          setMsg("Added to cart");
          setTimeout(() => setMsg(null), 2500);
        }}
        className="w-full rounded-sm bg-sw-indigo px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-sw-indigo-dark"
      >
        Add to cart
      </button>
      {msg ? (
        <p className="text-center text-sm font-medium text-neutral-700">{msg}</p>
      ) : null}
    </div>
  );
}
