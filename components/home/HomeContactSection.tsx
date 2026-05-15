import Link from "next/link";
import { site } from "@/lib/site";

export function HomeContactSection() {
  return (
    <section
      id="contact"
      className="scroll-mt-24 border-b border-neutral-200 bg-white py-14 sm:py-20"
    >
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14 2xl:px-20">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-neutral-500">
            Contact Us
          </p>
          <h2 className="mt-2 font-display text-2xl font-semibold text-neutral-900 sm:text-3xl md:text-4xl">
            We’re here for quotes & questions
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-neutral-600 sm:text-base">
            Reach out for institutional orders, vendor placements, or product
            advice—our team will respond as soon as your backend is connected.
          </p>
          <ul className="mt-6 space-y-2 text-sm text-neutral-800">
            <li>
              <span className="font-medium">Phone / WhatsApp:</span>{" "}
              <a
                className="underline decoration-neutral-300 underline-offset-2 hover:text-neutral-950"
                href={`https://wa.me/${site.contact.whatsapp}`}
              >
                {site.contact.phone}
              </a>
            </li>
            <li>
              <span className="font-medium">Email:</span>{" "}
              <a
                className="underline decoration-neutral-300 underline-offset-2 hover:text-neutral-950"
                href={`mailto:${site.contact.email}`}
              >
                {site.contact.email}
              </a>
            </li>
            <li className="text-neutral-600">{site.contact.address}</li>
          </ul>
          <div className="mt-8 flex justify-center">
            <Link
              href="/contact"
              className="inline-flex rounded-sm border border-neutral-300 bg-white px-6 py-2.5 text-sm font-semibold text-neutral-900 transition hover:border-neutral-900"
            >
              Open contact form
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
