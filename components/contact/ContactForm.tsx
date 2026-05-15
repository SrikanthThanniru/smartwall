"use client";

import { useState } from "react";
import { site } from "@/lib/site";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sent">("idle");

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sent");
  }

  return (
    <div className="grid gap-12 lg:grid-cols-2">
      <div>
        <h1 className="font-display text-3xl font-semibold text-stone-900 sm:text-4xl">
          Contact & enquiries
        </h1>
        <p className="mt-4 text-sm text-stone-600 sm:text-base">
          Reach the SmartWall team for institutional quotes, vendor placements,
          or product questions. This form is a UI placeholder—wire it to your
          backend or form service.
        </p>
        <ul className="mt-8 space-y-3 text-sm text-stone-700">
          <li>
            <span className="font-semibold text-stone-900">Phone / WhatsApp:</span>{" "}
            <a
              className="text-teal-800 underline-offset-2 hover:underline"
              href={`https://wa.me/${site.contact.whatsapp}`}
            >
              {site.contact.phone}
            </a>
          </li>
          <li>
            <span className="font-semibold text-stone-900">Email:</span>{" "}
            <a
              className="text-teal-800 underline-offset-2 hover:underline"
              href={`mailto:${site.contact.email}`}
            >
              {site.contact.email}
            </a>
          </li>
          <li>
            <span className="font-semibold text-stone-900">Studio:</span>{" "}
            {site.contact.address}
          </li>
        </ul>
      </div>

      <form
        onSubmit={onSubmit}
        className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm sm:p-8"
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block text-sm font-medium text-stone-800 sm:col-span-1">
            Name
            <input
              required
              name="name"
              className="mt-1 w-full rounded-xl border border-stone-200 px-3 py-2 text-sm outline-none ring-teal-800/0 focus:border-teal-800/40 focus:ring-4"
            />
          </label>
          <label className="block text-sm font-medium text-stone-800 sm:col-span-1">
            Organisation
            <input
              name="org"
              className="mt-1 w-full rounded-xl border border-stone-200 px-3 py-2 text-sm outline-none ring-teal-800/0 focus:border-teal-800/40 focus:ring-4"
            />
          </label>
          <label className="block text-sm font-medium text-stone-800 sm:col-span-2">
            Email
            <input
              required
              type="email"
              name="email"
              className="mt-1 w-full rounded-xl border border-stone-200 px-3 py-2 text-sm outline-none ring-teal-800/0 focus:border-teal-800/40 focus:ring-4"
            />
          </label>
          <label className="block text-sm font-medium text-stone-800 sm:col-span-2">
            Message
            <textarea
              required
              name="message"
              rows={5}
              className="mt-1 w-full rounded-xl border border-stone-200 px-3 py-2 text-sm outline-none ring-teal-800/0 focus:border-teal-800/40 focus:ring-4"
            />
          </label>
        </div>
        <button
          type="submit"
          className="mt-6 w-full rounded-full bg-teal-800 py-3 text-sm font-semibold text-white hover:bg-teal-900"
        >
          {status === "sent" ? "Message recorded (demo)" : "Send message"}
        </button>
      </form>
    </div>
  );
}
