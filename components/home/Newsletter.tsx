"use client";

import { useState } from "react";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <section className="border-t border-neutral-200 bg-neutral-50 py-14 sm:py-16">
      <div className="mx-auto flex w-full max-w-3xl flex-col items-center gap-8 px-4 text-center sm:px-6 lg:px-10 xl:px-14 2xl:px-20">
        <div className="max-w-xl">
          <h2 className="font-display text-2xl font-semibold text-neutral-900 sm:text-3xl">
            Stay inspired
          </h2>
          <p className="mt-2 text-sm text-neutral-600 sm:text-base">
            Subscribe to receive exclusive offers, design tips, and new
            arrivals—connect your email service when ready.
          </p>
        </div>
        <form
          onSubmit={onSubmit}
          className="flex w-full max-w-md flex-col gap-3 sm:flex-row sm:items-stretch sm:justify-center"
        >
          <label className="sr-only" htmlFor="newsletter-email">
            Email
          </label>
          <input
            id="newsletter-email"
            type="email"
            required
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setSent(false);
            }}
            placeholder="Enter your email"
            className="w-full flex-1 rounded-sm border border-neutral-300 bg-white px-4 py-3 text-sm text-neutral-900 outline-none transition placeholder:text-neutral-400 focus:border-neutral-900 focus:ring-1 focus:ring-neutral-900"
          />
          <button
            type="submit"
            className="rounded-sm bg-neutral-900 px-8 py-3 text-sm font-semibold text-white transition hover:bg-neutral-800"
          >
            {sent ? "Subscribed" : "Subscribe"}
          </button>
        </form>
      </div>
    </section>
  );
}
